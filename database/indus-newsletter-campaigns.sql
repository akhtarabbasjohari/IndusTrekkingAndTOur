BEGIN;
CREATE TABLE IF NOT EXISTS indus_private.newsletter_campaigns (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), subject text NOT NULL CHECK(length(subject) BETWEEN 1 AND 180), body text NOT NULL CHECK(length(body) BETWEEN 1 AND 16000),
 state text NOT NULL DEFAULT 'draft' CHECK(state IN ('draft','queued','cancelled','completed')), created_at timestamptz NOT NULL DEFAULT now(), scheduled_at timestamptz, completed_at timestamptz, created_by uuid NOT NULL
);
CREATE TABLE IF NOT EXISTS indus_private.newsletter_campaign_deliveries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), campaign_id uuid NOT NULL REFERENCES indus_private.newsletter_campaigns(id), email text NOT NULL REFERENCES indus_private.newsletter_subscribers(email), consent_hash text NOT NULL,
 state text NOT NULL DEFAULT 'pending' CHECK(state IN ('pending','sending','accepted','unconfirmed','skipped','cancelled')), attempted_at timestamptz, finished_at timestamptz, attempts integer NOT NULL DEFAULT 0,
 UNIQUE(campaign_id,email)
);
CREATE TABLE IF NOT EXISTS indus_private.newsletter_campaign_unsubscribe (token_hash text PRIMARY KEY, delivery_id uuid NOT NULL REFERENCES indus_private.newsletter_campaign_deliveries(id));
ALTER TABLE indus_private.newsletter_campaign_unsubscribe ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.newsletter_campaign_unsubscribe FROM PUBLIC,anon,authenticated;
CREATE INDEX IF NOT EXISTS newsletter_delivery_queue ON indus_private.newsletter_campaign_deliveries(campaign_id,state,id);
CREATE INDEX IF NOT EXISTS newsletter_delivery_attempt ON indus_private.newsletter_campaign_deliveries(attempted_at);
CREATE TABLE IF NOT EXISTS indus_private.newsletter_campaign_quota (day date PRIMARY KEY, used integer NOT NULL CHECK(used>=0));
ALTER TABLE indus_private.newsletter_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE indus_private.newsletter_campaign_deliveries ENABLE ROW LEVEL SECURITY;
ALTER TABLE indus_private.newsletter_campaign_quota ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.newsletter_campaigns,indus_private.newsletter_campaign_deliveries,indus_private.newsletter_campaign_quota FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION indus_private.newsletter_finish() RETURNS void LANGUAGE sql SECURITY DEFINER SET search_path='' AS $$
 UPDATE indus_private.newsletter_campaigns c SET state='completed',completed_at=now() WHERE state='queued' AND NOT EXISTS(SELECT 1 FROM indus_private.newsletter_campaign_deliveries d WHERE d.campaign_id=c.id AND d.state IN ('pending','sending'));
$$;
REVOKE ALL ON FUNCTION indus_private.newsletter_finish() FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.indus_campaign_admin(p_action text,p_data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE c indus_private.newsletter_campaigns%ROWTYPE; cid uuid; n integer; due timestamptz; sub text; msg text; selected jsonb; off integer; result jsonb;
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_action IS NULL OR jsonb_typeof(p_data) IS DISTINCT FROM 'object' OR octet_length(p_data::text)>100000 THEN RAISE EXCEPTION 'Invalid request'; END IF;
 IF p_action='list' THEN
  off:=greatest(0,coalesce((p_data->>'offset')::integer,0));
  RETURN jsonb_build_object('subscribed',(SELECT count(*) FROM indus_private.newsletter_subscribers WHERE status='subscribed'),'total',(SELECT count(*) FROM indus_private.newsletter_campaigns),'rows',coalesce((SELECT jsonb_agg(to_jsonb(q) ORDER BY q.created_at DESC,q.id) FROM (SELECT x.*, (SELECT count(*) FROM indus_private.newsletter_campaign_deliveries d WHERE d.campaign_id=x.id) AS recipients,(SELECT count(*) FROM indus_private.newsletter_campaign_deliveries d WHERE d.campaign_id=x.id AND d.state='accepted') AS accepted,(SELECT count(*) FROM indus_private.newsletter_campaign_deliveries d WHERE d.campaign_id=x.id AND d.state='unconfirmed') AS unconfirmed,(SELECT count(*) FROM indus_private.newsletter_campaign_deliveries d WHERE d.campaign_id=x.id AND d.state IN ('pending','sending')) AS remaining FROM indus_private.newsletter_campaigns x ORDER BY x.created_at DESC,x.id LIMIT 25 OFFSET off) q),'[]'::jsonb));
 END IF;
 IF p_action='create' THEN
  sub:=btrim(p_data->>'subject'); msg:=btrim(p_data->>'body');
  IF sub IS NULL OR length(sub) NOT BETWEEN 1 AND 180 OR sub ~ '[\r\n]' OR msg IS NULL OR length(msg) NOT BETWEEN 1 AND 16000 THEN RAISE EXCEPTION 'Invalid subject or message'; END IF;
  INSERT INTO indus_private.newsletter_campaigns(subject,body,created_by) VALUES(sub,msg,auth.uid()) RETURNING id INTO cid;
  RETURN jsonb_build_object('id',cid);
 END IF;
 cid:=(p_data->>'id')::uuid;
 IF p_action='detail' THEN
  SELECT * INTO STRICT c FROM indus_private.newsletter_campaigns WHERE id=cid;
  off:=greatest(0,coalesce((p_data->>'offset')::integer,0));
  RETURN jsonb_build_object('campaign',to_jsonb(c),'total',(SELECT count(*) FROM indus_private.newsletter_campaign_deliveries WHERE campaign_id=cid),'rows',coalesce((SELECT jsonb_agg(to_jsonb(q)) FROM (SELECT id,email,state,attempted_at,finished_at,attempts FROM indus_private.newsletter_campaign_deliveries WHERE campaign_id=cid ORDER BY email LIMIT 50 OFFSET off) q),'[]'::jsonb));
 END IF;
 PERFORM pg_advisory_xact_lock(870094);
 SELECT * INTO STRICT c FROM indus_private.newsletter_campaigns WHERE id=cid FOR UPDATE;
 IF p_action='edit' AND c.state='draft' THEN
  sub:=btrim(p_data->>'subject'); msg:=btrim(p_data->>'body');
  IF sub IS NULL OR length(sub) NOT BETWEEN 1 AND 180 OR sub ~ '[\r\n]' OR msg IS NULL OR length(msg) NOT BETWEEN 1 AND 16000 THEN RAISE EXCEPTION 'Invalid subject or message'; END IF;
  UPDATE indus_private.newsletter_campaigns SET subject=sub,body=msg WHERE id=cid;
 ELSIF p_action='queue' AND c.state='draft' THEN
  due:=coalesce((p_data->>'scheduled_at')::timestamptz,now());
  IF due>now()+interval '365 days' THEN RAISE EXCEPTION 'Schedule too far ahead'; END IF;
  selected:=p_data->'emails';
  IF selected IS NOT NULL AND (jsonb_typeof(selected) IS DISTINCT FROM 'array' OR jsonb_array_length(selected)>1000) THEN RAISE EXCEPTION 'Invalid recipient selection'; END IF;
  INSERT INTO indus_private.newsletter_campaign_deliveries(campaign_id,email,consent_hash)
   SELECT cid,s.email,s.token_hash FROM indus_private.newsletter_subscribers s WHERE s.status='subscribed' AND (selected IS NULL OR selected ? s.email);
  GET DIAGNOSTICS n=ROW_COUNT; IF n=0 THEN RAISE EXCEPTION 'No confirmed recipients'; END IF;
  UPDATE indus_private.newsletter_campaigns SET state='queued',scheduled_at=greatest(due,now()) WHERE id=cid;
  RETURN jsonb_build_object('recipients',n);
 ELSIF p_action='cancel' AND c.state IN ('draft','queued') THEN
  UPDATE indus_private.newsletter_campaigns SET state='cancelled',completed_at=now() WHERE id=cid;
  UPDATE indus_private.newsletter_campaign_deliveries SET state='cancelled',finished_at=now() WHERE campaign_id=cid AND state='pending';
 ELSIF p_action='retry' AND c.state IN ('queued','completed') AND p_data->>'acknowledge'='true' THEN
  UPDATE indus_private.newsletter_campaign_deliveries SET state='pending',finished_at=NULL WHERE campaign_id=cid AND id=(p_data->>'delivery_id')::uuid AND state='unconfirmed' AND attempts<3;
  IF NOT FOUND THEN RAISE EXCEPTION 'Cannot retry this record'; END IF;
  UPDATE indus_private.newsletter_campaigns SET state='queued',completed_at=NULL,scheduled_at=now() WHERE id=cid;
 ELSE RAISE EXCEPTION 'Invalid campaign action or state'; END IF;
 RETURN jsonb_build_object('ok',true);
END $$;
CREATE OR REPLACE FUNCTION public.indus_campaign_worker(p_token text,p_action text,p_data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text; cipher text; d indus_private.newsletter_campaign_deliveries%ROWTYPE; c indus_private.newsletter_campaigns%ROWTYPE; day_key date:=(now() AT TIME ZONE 'UTC')::date; n integer; new_hash text;
BEGIN
 SELECT token_hash,provider_cipher INTO h,cipher FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 PERFORM pg_advisory_xact_lock(870094);
 IF p_action='check' THEN
  SELECT d0.* INTO d FROM indus_private.newsletter_campaign_deliveries d0 WHERE d0.id=(p_data->>'id')::uuid AND d0.state='sending' AND d0.attempts=(p_data->>'attempt')::integer;
  IF NOT FOUND THEN RETURN jsonb_build_object('allowed',false); END IF;
  IF NOT EXISTS(SELECT 1 FROM indus_private.newsletter_subscribers s WHERE s.email=d.email AND s.status='subscribed' AND s.token_hash=d.consent_hash) OR NOT EXISTS(SELECT 1 FROM indus_private.newsletter_campaigns c0 WHERE c0.id=d.campaign_id AND c0.state='queued') THEN
   UPDATE indus_private.newsletter_campaign_deliveries SET state='skipped',finished_at=now() WHERE id=d.id;
   PERFORM indus_private.newsletter_finish(); RETURN jsonb_build_object('allowed',false);
  END IF;
  RETURN jsonb_build_object('allowed',true);
 END IF;
 IF p_action='finish' THEN
  IF p_data->>'state' IS NULL OR p_data->>'state' NOT IN ('accepted','unconfirmed') THEN RAISE EXCEPTION 'Invalid result'; END IF;
  UPDATE indus_private.newsletter_campaign_deliveries SET state=p_data->>'state',finished_at=now() WHERE id=(p_data->>'id')::uuid AND state='sending' AND attempts=(p_data->>'attempt')::integer;
  IF NOT FOUND THEN RAISE EXCEPTION 'Stale result'; END IF;
  PERFORM indus_private.newsletter_finish(); RETURN jsonb_build_object('ok',true);
 END IF;
 IF p_action IS DISTINCT FROM 'claim' THEN RAISE EXCEPTION 'Invalid action'; END IF;
 new_hash:=p_data->>'hash'; IF new_hash IS NULL OR new_hash !~ '^[0-9a-f]{64}$' THEN RAISE EXCEPTION 'Invalid token'; END IF;
 UPDATE indus_private.newsletter_campaign_deliveries SET state='unconfirmed',finished_at=now() WHERE state='sending' AND attempted_at<now()-interval '10 minutes';
 UPDATE indus_private.newsletter_campaign_deliveries pending_delivery SET state='skipped',finished_at=now() WHERE pending_delivery.state='pending' AND NOT EXISTS(SELECT 1 FROM indus_private.newsletter_subscribers s WHERE s.email=pending_delivery.email AND s.status='subscribed' AND s.token_hash=pending_delivery.consent_hash);
 PERFORM indus_private.newsletter_finish();
 SELECT used INTO n FROM indus_private.newsletter_campaign_quota WHERE day=day_key;
 IF coalesce(n,0)>=50 THEN RETURN jsonb_build_object('limited',true); END IF;
 IF EXISTS(SELECT 1 FROM indus_private.newsletter_campaign_deliveries WHERE state='sending' OR attempted_at>now()-interval '1 minute') THEN RETURN jsonb_build_object('busy',true); END IF;
 SELECT d0.* INTO d FROM indus_private.newsletter_campaign_deliveries d0 JOIN indus_private.newsletter_campaigns c0 ON c0.id=d0.campaign_id WHERE d0.state='pending' AND c0.state='queued' AND c0.scheduled_at<=now() ORDER BY c0.scheduled_at,d0.id LIMIT 1 FOR UPDATE OF d0;
 IF NOT FOUND THEN RETURN jsonb_build_object('idle',true); END IF;
 SELECT * INTO STRICT c FROM indus_private.newsletter_campaigns WHERE id=d.campaign_id;
 INSERT INTO indus_private.newsletter_campaign_quota VALUES(day_key,1) ON CONFLICT(day) DO UPDATE SET used=indus_private.newsletter_campaign_quota.used+1;
 INSERT INTO indus_private.newsletter_campaign_unsubscribe(token_hash,delivery_id) VALUES(new_hash,d.id);
 UPDATE indus_private.newsletter_campaign_deliveries SET state='sending',attempted_at=now(),attempts=attempts+1 WHERE id=d.id;
 RETURN jsonb_build_object('id',d.id,'attempt',d.attempts+1,'email',d.email,'subject',c.subject,'body',c.body,'provider_cipher',cipher);
END $$;
-- Preserve confirmation and original unsubscribe links, and recognize campaign-specific links.
CREATE OR REPLACE FUNCTION public.indus_newsletter_choice(p_hash text,p_action text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF p_hash IS NULL OR p_hash !~ '^[0-9a-f]{64}$' THEN RETURN false; END IF;
 IF p_action='confirm' THEN
 UPDATE indus_private.newsletter_subscribers SET status='subscribed',confirmed_at=coalesce(confirmed_at,now()) WHERE token_hash=p_hash AND ((status='pending' AND expires_at>now()) OR status='subscribed');
 ELSIF p_action='unsubscribe' THEN
 UPDATE indus_private.newsletter_subscribers s SET status='unsubscribed',unsubscribed_at=coalesce(unsubscribed_at,now()) WHERE s.token_hash=p_hash OR EXISTS(SELECT 1 FROM indus_private.newsletter_campaign_unsubscribe u JOIN indus_private.newsletter_campaign_deliveries d ON d.id=u.delivery_id WHERE u.token_hash=p_hash AND d.email=s.email AND d.consent_hash=s.token_hash);
 ELSE RETURN false; END IF;
 RETURN FOUND;
END $$;
REVOKE ALL ON FUNCTION public.indus_campaign_admin(text,jsonb),public.indus_campaign_worker(text,text,jsonb),public.indus_newsletter_choice(text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_campaign_admin(text,jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.indus_campaign_worker(text,text,jsonb),public.indus_newsletter_choice(text,text) TO anon,authenticated;
COMMIT;
