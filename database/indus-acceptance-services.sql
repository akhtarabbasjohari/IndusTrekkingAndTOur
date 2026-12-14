BEGIN;
-- Public submissions are private drafts. No public INSERT or admin bypass.
CREATE TABLE IF NOT EXISTS indus_private.guest_review_quota(window_start timestamptz PRIMARY KEY, used integer NOT NULL);
CREATE TABLE IF NOT EXISTS indus_private.guest_review_receipts(fingerprint text PRIMARY KEY, created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE indus_private.guest_review_quota ENABLE ROW LEVEL SECURITY;
ALTER TABLE indus_private.guest_review_receipts ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.guest_review_quota,indus_private.guest_review_receipts FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.indus_guest_review_submit(p_token text,p_review jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text; n integer; w timestamptz:=date_trunc('hour',now()); fp text; k text; payload jsonb; nm text; co text; msg text; trip text; stars integer;
BEGIN
 SELECT token_hash INTO h FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 IF jsonb_typeof(p_review) IS DISTINCT FROM 'object' OR octet_length(p_review::text)>12000 OR p_review->'consent' IS DISTINCT FROM 'true'::jsonb THEN RAISE EXCEPTION 'Invalid review'; END IF;
 nm:=btrim(p_review->>'name'); co:=btrim(p_review->>'country'); msg:=btrim(p_review->>'description'); trip:=btrim(coalesce(p_review->>'adventure',''));
 IF jsonb_typeof(p_review->'name') IS DISTINCT FROM 'string' OR jsonb_typeof(p_review->'country') IS DISTINCT FROM 'string' OR jsonb_typeof(p_review->'description') IS DISTINCT FROM 'string' OR length(nm) NOT BETWEEN 2 AND 120 OR length(co) NOT BETWEEN 2 AND 100 OR length(msg) NOT BETWEEN 20 AND 2000 OR length(trip)>160 OR (nm||co||trip) ~ '[[:cntrl:]]' OR jsonb_typeof(p_review->'rating') IS DISTINCT FROM 'number' OR p_review->>'rating' !~ '^[1-5]$' THEN RAISE EXCEPTION 'Invalid review fields'; END IF;
 stars:=(p_review->>'rating')::integer;
 payload:=jsonb_build_object('_workspace_bucket','Guest Reviews','title',nm,'country',co,'description',msg,'adventure',trip,'rating',stars::text,'visible',false,'home',false,'guest',true,'date',to_char(current_date,'YYYY-MM-DD'));
 fp:=encode(sha256(convert_to(payload::text,'UTF8')),'hex');
 PERFORM pg_advisory_xact_lock(870021);
 DELETE FROM indus_private.guest_review_receipts WHERE created_at<now()-interval '7 days';
 IF EXISTS(SELECT 1 FROM indus_private.guest_review_receipts WHERE fingerprint=fp) THEN RETURN jsonb_build_object('accepted',true); END IF;
 SELECT used INTO n FROM indus_private.guest_review_quota WHERE window_start=w;
 IF coalesce(n,0)>=20 THEN RETURN jsonb_build_object('limited',true); END IF;
 DELETE FROM indus_private.guest_review_quota WHERE window_start<w-interval '24 hours';
 INSERT INTO indus_private.guest_review_quota AS q VALUES(w,1) ON CONFLICT(window_start) DO UPDATE SET used=q.used+1;
 k:='cms/'||gen_random_uuid()::text;
 INSERT INTO public.indus_drafts(content_key,kind,title,payload) VALUES(k,'guest_review',nm,payload);
 INSERT INTO indus_private.guest_review_receipts(fingerprint) VALUES(fp);
 RETURN jsonb_build_object('accepted',true);
END $$;
REVOKE ALL ON FUNCTION public.indus_guest_review_submit(text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_guest_review_submit(text,jsonb) TO anon,authenticated;
-- Track acceptance separately from consent, and never expose recipient data anonymously.
ALTER TABLE indus_private.newsletter_subscribers ADD COLUMN IF NOT EXISTS delivery_status text NOT NULL DEFAULT 'unknown' CHECK(delivery_status IN ('unknown','accepted','failed'));
ALTER TABLE indus_private.newsletter_subscribers ADD COLUMN IF NOT EXISTS delivery_at timestamptz;
CREATE OR REPLACE FUNCTION public.indus_newsletter_delivery(p_token text,p_hash text,p_status text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text;
BEGIN
 SELECT token_hash INTO h FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 IF p_hash IS NULL OR p_hash !~ '^[0-9a-f]{64}$' OR p_status IS NULL OR p_status NOT IN ('accepted','failed') THEN RAISE EXCEPTION 'Invalid result'; END IF;
 UPDATE indus_private.newsletter_subscribers SET delivery_status=p_status,delivery_at=now() WHERE token_hash=p_hash; RETURN FOUND;
END $$;
REVOKE ALL ON FUNCTION public.indus_newsletter_delivery(text,text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_newsletter_delivery(text,text,text) TO anon,authenticated;
CREATE OR REPLACE FUNCTION public.indus_newsletter_list(p_offset integer DEFAULT 0) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 RETURN jsonb_build_object('total',(SELECT count(*) FROM indus_private.newsletter_subscribers),'subscribed',(SELECT count(*) FROM indus_private.newsletter_subscribers WHERE status='subscribed'),'rows',coalesce((SELECT jsonb_agg(to_jsonb(t)) FROM (SELECT email,status,requested_at,confirmed_at,unsubscribed_at,CASE WHEN delivery_at>=requested_at THEN delivery_status ELSE 'unknown' END AS delivery_status FROM indus_private.newsletter_subscribers ORDER BY requested_at DESC,email LIMIT 50 OFFSET greatest(0,coalesce(p_offset,0))) t),'[]'::jsonb));
END $$;
REVOKE ALL ON FUNCTION public.indus_newsletter_list(integer) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_newsletter_list(integer) TO authenticated;
-- An owner must be explicitly designated by the database administrator. Never infer one.
CREATE TABLE IF NOT EXISTS indus_private.workspace_owners(user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS indus_private.admin_access_log(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,actor uuid NOT NULL,target uuid NOT NULL,action text NOT NULL,created_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE indus_private.workspace_owners ENABLE ROW LEVEL SECURITY;
ALTER TABLE indus_private.admin_access_log ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.workspace_owners,indus_private.admin_access_log FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.indus_admin_access(p_action text,p_user uuid DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE actor uuid:=auth.uid(); owner_ok boolean;
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 PERFORM pg_advisory_xact_lock(870093);
 SELECT EXISTS(SELECT 1 FROM indus_private.workspace_owners WHERE user_id=actor) INTO owner_ok;
 IF p_action IN ('grant','revoke') THEN
  IF NOT owner_ok OR p_user IS NULL OR p_user=actor OR EXISTS(SELECT 1 FROM indus_private.workspace_owners WHERE user_id=p_user) THEN RAISE EXCEPTION 'Owner authorization required; owners cannot be changed here' USING ERRCODE='42501'; END IF;
  IF p_action='grant' THEN
   IF NOT EXISTS(SELECT 1 FROM auth.users WHERE id=p_user AND email_confirmed_at IS NOT NULL) THEN RAISE EXCEPTION 'Confirmed existing Auth account required'; END IF;
   IF NOT EXISTS(SELECT 1 FROM indus_private.admin_members WHERE user_id=p_user) THEN INSERT INTO indus_private.admin_members(user_id) VALUES(p_user); END IF;
  ELSE DELETE FROM indus_private.admin_members WHERE user_id=p_user; END IF;
  INSERT INTO indus_private.admin_access_log(actor,target,action) VALUES(actor,p_user,p_action);
 ELSIF p_action IS DISTINCT FROM 'list' THEN RAISE EXCEPTION 'Invalid action'; END IF;
 RETURN jsonb_build_object('owner',owner_ok,'rows',coalesce((SELECT jsonb_agg(jsonb_build_object('id',u.id,'email',u.email,'owner',EXISTS(SELECT 1 FROM indus_private.workspace_owners o WHERE o.user_id=u.id)) ORDER BY u.email) FROM indus_private.admin_members a JOIN auth.users u ON u.id=a.user_id),'[]'::jsonb));
END $$;
REVOKE ALL ON FUNCTION public.indus_admin_access(text,uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_admin_access(text,uuid) TO authenticated;
-- Editable text templates; mandatory confirmation/unsubscribe links and enquiry data are appended by code.
CREATE TABLE IF NOT EXISTS indus_private.message_templates(kind text PRIMARY KEY,subject text NOT NULL,body text NOT NULL,updated_at timestamptz NOT NULL DEFAULT now());
ALTER TABLE indus_private.message_templates ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.message_templates FROM PUBLIC,anon,authenticated;
INSERT INTO indus_private.message_templates(kind,subject,body) VALUES
 ('newsletter','Confirm your Indus newsletter subscription','Please confirm your request to receive travel updates from Indus Trekking & Tour:'),
 ('contact','Indus website — Contact enquiry','Hello Team, you have received a new enquiry through the website.'),
 ('trip_plan','Indus website — Trip plan request','Hello Team, you have received a new trip plan request through the website.'),
 ('adventure','Indus website — Adventure enquiry','Hello Team, you have received a new adventure enquiry through the website.') ON CONFLICT(kind) DO NOTHING;
CREATE OR REPLACE FUNCTION public.indus_message_templates(p_kind text DEFAULT NULL,p_subject text DEFAULT NULL,p_body text DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_kind IS NOT NULL THEN
  IF p_kind NOT IN ('newsletter','contact','trip_plan','adventure') OR p_subject IS NULL OR length(btrim(p_subject)) NOT BETWEEN 1 AND 180 OR p_subject ~ '[[:cntrl:]]' OR p_body IS NULL OR length(btrim(p_body)) NOT BETWEEN 1 AND 2000 THEN RAISE EXCEPTION 'Invalid template'; END IF;
  UPDATE indus_private.message_templates SET subject=btrim(p_subject),body=btrim(p_body),updated_at=now() WHERE kind=p_kind;
 END IF;
 RETURN coalesce((SELECT jsonb_agg(to_jsonb(t) ORDER BY kind) FROM indus_private.message_templates t),'[]'::jsonb);
END $$;
CREATE OR REPLACE FUNCTION public.indus_message_template_read(p_token text,p_kind text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text;
BEGIN
 SELECT token_hash INTO h FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 RETURN (SELECT jsonb_build_object('subject',subject,'body',body) FROM indus_private.message_templates WHERE kind=p_kind);
END $$;
REVOKE ALL ON FUNCTION public.indus_message_templates(text,text,text),public.indus_message_template_read(text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_message_templates(text,text,text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.indus_message_template_read(text,text) TO anon,authenticated;
COMMIT;
SELECT 'ACCEPTANCE_SERVICES_MIGRATION_APPLIED' AS result;
