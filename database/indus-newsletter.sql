BEGIN;
CREATE TABLE IF NOT EXISTS indus_private.newsletter_subscribers (
 email text PRIMARY KEY, token_hash text NOT NULL UNIQUE, status text NOT NULL CHECK(status IN ('pending','subscribed','unsubscribed')),
 requested_at timestamptz NOT NULL DEFAULT now(), confirmed_at timestamptz, unsubscribed_at timestamptz,
 expires_at timestamptz NOT NULL, consent_version text NOT NULL DEFAULT 'newsletter-v1'
);
CREATE TABLE IF NOT EXISTS indus_private.newsletter_quota (window_start timestamptz PRIMARY KEY, used integer NOT NULL);
ALTER TABLE indus_private.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE indus_private.newsletter_quota ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.newsletter_subscribers,indus_private.newsletter_quota FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.indus_newsletter_request(p_token text,p_email text,p_hash text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text; cipher text; s indus_private.newsletter_subscribers%ROWTYPE; w timestamptz:=date_trunc('hour',now()); n integer;
BEGIN
 SELECT token_hash,provider_cipher INTO h,cipher FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 IF p_email IS NULL OR length(p_email)>254 OR p_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[A-Za-z]{2,}$' OR p_email<>lower(btrim(p_email)) OR p_hash IS NULL OR p_hash !~ '^[0-9a-f]{64}$' THEN RAISE EXCEPTION 'Invalid request'; END IF;
 PERFORM pg_advisory_xact_lock(870091);
 SELECT * INTO s FROM indus_private.newsletter_subscribers WHERE email=p_email;
 IF s.status='subscribed' OR (s.requested_at>now()-interval '10 minutes') THEN RETURN jsonb_build_object('send',false); END IF;
 DELETE FROM indus_private.newsletter_quota WHERE window_start<w-interval '24 hours';
 SELECT used INTO n FROM indus_private.newsletter_quota WHERE window_start=w;
 IF coalesce(n,0)>=20 THEN RETURN jsonb_build_object('limited',true); END IF;
 INSERT INTO indus_private.newsletter_quota VALUES(w,1) ON CONFLICT(window_start) DO UPDATE SET used=indus_private.newsletter_quota.used+1;
 INSERT INTO indus_private.newsletter_subscribers(email,token_hash,status,requested_at,expires_at) VALUES(p_email,p_hash,'pending',now(),now()+interval '48 hours') ON CONFLICT(email) DO UPDATE SET token_hash=excluded.token_hash,status='pending',requested_at=now(),expires_at=excluded.expires_at,confirmed_at=NULL,unsubscribed_at=NULL;
 RETURN jsonb_build_object('send',true,'provider_cipher',cipher);
END $$;
CREATE OR REPLACE FUNCTION public.indus_newsletter_choice(p_hash text,p_action text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF p_hash IS NULL OR p_hash !~ '^[0-9a-f]{64}$' THEN RETURN false; END IF;
 IF p_action='confirm' THEN
 UPDATE indus_private.newsletter_subscribers SET status='subscribed',confirmed_at=coalesce(confirmed_at,now()) WHERE token_hash=p_hash AND ((status='pending' AND expires_at>now()) OR status='subscribed');
 ELSIF p_action='unsubscribe' THEN
 UPDATE indus_private.newsletter_subscribers SET status='unsubscribed',unsubscribed_at=coalesce(unsubscribed_at,now()) WHERE token_hash=p_hash;
 ELSE RETURN false; END IF;
 RETURN FOUND;
END $$;
CREATE OR REPLACE FUNCTION public.indus_newsletter_list(p_offset integer DEFAULT 0) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 RETURN jsonb_build_object('total',(SELECT count(*) FROM indus_private.newsletter_subscribers),'subscribed',(SELECT count(*) FROM indus_private.newsletter_subscribers WHERE status='subscribed'),'rows',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT email,status,requested_at,confirmed_at,unsubscribed_at FROM indus_private.newsletter_subscribers ORDER BY requested_at DESC,email LIMIT 50 OFFSET greatest(0,coalesce(p_offset,0))) t),'[]'::jsonb));
END $$;
REVOKE ALL ON FUNCTION public.indus_newsletter_request(text,text,text),public.indus_newsletter_choice(text,text),public.indus_newsletter_list(integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_newsletter_request(text,text,text),public.indus_newsletter_choice(text,text) TO anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_newsletter_list(integer) TO authenticated;
COMMIT;
