-- Indus business management. Run as the project owner in Supabase SQL Editor.
-- Additive migration. Existing enquiries and content are preserved. No SMTP or auth changes.
BEGIN;
SET LOCAL lock_timeout = '10s';
SET LOCAL statement_timeout = '120s';

-- Require the known project schema instead of guessing existing structures.
DO $$ BEGIN
 IF to_regclass('public.indus_enquiries') IS NULL OR to_regclass('indus_private.admin_members') IS NULL OR to_regclass('indus_private.email_configuration') IS NULL OR to_regclass('indus_private.email_quota') IS NULL OR to_regprocedure('indus_private.is_admin()') IS NULL THEN
  RAISE EXCEPTION 'Indus project schema does not match the inspected project';
 END IF;
 IF EXISTS(SELECT 1 FROM public.indus_enquiries WHERE source IS NULL OR source NOT IN ('contact','trip_plan','adventure')) THEN RAISE EXCEPTION 'Unknown historical enquiry source; inspect before migration'; END IF;
END $$;

CREATE TABLE IF NOT EXISTS indus_private.business_customers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 email text NOT NULL UNIQUE CHECK (email=lower(btrim(email)) AND length(email) BETWEEN 3 AND 254),
 name text NOT NULL CHECK (length(btrim(name)) BETWEEN 1 AND 240),
 phone text NOT NULL DEFAULT '' CHECK (length(phone)<=100),
 country text NOT NULL DEFAULT '' CHECK (length(country)<=120),
 notes text NOT NULL DEFAULT '' CHECK (length(notes)<=10000),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 updated_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
ALTER TABLE public.indus_enquiries ADD COLUMN IF NOT EXISTS customer_id uuid REFERENCES indus_private.business_customers(id) ON DELETE RESTRICT;
ALTER TABLE public.indus_enquiries ADD COLUMN IF NOT EXISTS archived_at timestamptz;
ALTER TABLE public.indus_enquiries ADD COLUMN IF NOT EXISTS submission_hash text;
ALTER TABLE public.indus_enquiries ADD COLUMN IF NOT EXISTS email_status text NOT NULL DEFAULT 'not_recorded';
-- Replace only the known legacy single-column source check. Do not drop unrelated constraints.
DO $$ DECLARE c record; a smallint; BEGIN
 SELECT attnum INTO a FROM pg_attribute WHERE attrelid='public.indus_enquiries'::regclass AND attname='source' AND NOT attisdropped;
 FOR c IN SELECT conname,pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND contype='c' AND a=ANY(conkey) LOOP
  IF c.conname='indus_business_enquiry_source' THEN CONTINUE; END IF;
  IF c.def LIKE '%adventure%' THEN CONTINUE; END IF;
  IF c.def NOT LIKE '%contact%' OR c.def NOT LIKE '%trip_plan%' OR EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND conname=c.conname AND cardinality(conkey)<>1) THEN
   RAISE EXCEPTION 'Unexpected enquiry source constraint: %',c.conname;
  END IF;
  EXECUTE format('ALTER TABLE public.indus_enquiries DROP CONSTRAINT %I',c.conname);
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND conname='indus_business_enquiry_source') THEN
  ALTER TABLE public.indus_enquiries ADD CONSTRAINT indus_business_enquiry_source CHECK (source IN ('contact','trip_plan','adventure'));
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND conname='indus_business_email_status') THEN
  ALTER TABLE public.indus_enquiries ADD CONSTRAINT indus_business_email_status CHECK (email_status IN ('not_recorded','pending','accepted','failed','skipped'));
 END IF;
END $$;
-- Extend only the legacy status constraint, retaining all original statuses.
DO $$ DECLARE c record; a smallint; BEGIN
 IF EXISTS(SELECT 1 FROM public.indus_enquiries WHERE status IS NULL OR status NOT IN ('new','contacted','in_progress','replied','quotation_sent','accepted','closed')) THEN RAISE EXCEPTION 'Unknown historical enquiry status; inspect before migration'; END IF;
 SELECT attnum INTO a FROM pg_attribute WHERE attrelid='public.indus_enquiries'::regclass AND attname='status' AND NOT attisdropped;
 FOR c IN SELECT conname,pg_get_constraintdef(oid) AS def FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND contype='c' AND a=ANY(conkey) LOOP
  IF c.conname='indus_business_enquiry_status' OR c.def LIKE '%quotation_sent%' THEN CONTINUE; END IF;
  IF c.def NOT LIKE '%new%' OR c.def NOT LIKE '%in_progress%' OR c.def NOT LIKE '%replied%' OR c.def NOT LIKE '%closed%' OR EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND conname=c.conname AND cardinality(conkey)<>1) THEN RAISE EXCEPTION 'Unexpected enquiry status constraint: %',c.conname; END IF;
  EXECUTE format('ALTER TABLE public.indus_enquiries DROP CONSTRAINT %I',c.conname);
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM pg_constraint WHERE conrelid='public.indus_enquiries'::regclass AND conname='indus_business_enquiry_status') THEN
  ALTER TABLE public.indus_enquiries ADD CONSTRAINT indus_business_enquiry_status CHECK (status IN ('new','contacted','in_progress','replied','quotation_sent','accepted','closed'));
 END IF;
END $$;
CREATE INDEX IF NOT EXISTS indus_business_enquiry_source_created_idx ON public.indus_enquiries(source,created_at DESC);
CREATE INDEX IF NOT EXISTS indus_business_enquiry_customer_idx ON public.indus_enquiries(customer_id);
CREATE INDEX IF NOT EXISTS indus_business_enquiry_hash_idx ON public.indus_enquiries(submission_hash,created_at DESC) WHERE submission_hash IS NOT NULL;

CREATE TABLE IF NOT EXISTS indus_private.business_bookings (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 enquiry_id uuid UNIQUE REFERENCES public.indus_enquiries(id) ON DELETE RESTRICT,
 customer_id uuid NOT NULL REFERENCES indus_private.business_customers(id) ON DELETE RESTRICT,
 trip text NOT NULL CHECK (length(btrim(trip)) BETWEEN 1 AND 500),
 departure date NOT NULL,
 return_date date NOT NULL CHECK (return_date>=departure),
 travellers integer NOT NULL CHECK (travellers BETWEEN 1 AND 10000),
 currency text NOT NULL CHECK (currency ~ '^[A-Z]{3}$'),
 total numeric(14,2) NOT NULL CHECK (total>=0),
 status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','confirmed','completed','cancelled')),
 notes text NOT NULL DEFAULT '' CHECK (length(notes)<=10000),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 updated_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 created_by uuid
);
CREATE INDEX IF NOT EXISTS indus_business_booking_dates_idx ON indus_private.business_bookings(departure,return_date);
CREATE INDEX IF NOT EXISTS indus_business_booking_customer_idx ON indus_private.business_bookings(customer_id);
CREATE TABLE IF NOT EXISTS indus_private.business_payments (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 booking_id uuid NOT NULL REFERENCES indus_private.business_bookings(id) ON DELETE RESTRICT,
 amount numeric(14,2) NOT NULL CHECK (amount>0),
 paid_on date NOT NULL,
 method text NOT NULL CHECK (length(btrim(method)) BETWEEN 1 AND 80),
 reference text NOT NULL DEFAULT '' CHECK (length(reference)<=240),
 notes text NOT NULL DEFAULT '' CHECK (length(notes)<=2000),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 created_by uuid,
 voided_at timestamptz,
 void_reason text CHECK (length(void_reason)<=1000),
 voided_by uuid
);
CREATE INDEX IF NOT EXISTS indus_business_payment_booking_idx ON indus_private.business_payments(booking_id,created_at);
CREATE TABLE IF NOT EXISTS indus_private.business_travellers (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 booking_id uuid NOT NULL REFERENCES indus_private.business_bookings(id) ON DELETE RESTRICT,
 name text NOT NULL CHECK (length(btrim(name)) BETWEEN 1 AND 240),
 notes text NOT NULL DEFAULT '' CHECK (length(notes)<=2000),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
CREATE INDEX IF NOT EXISTS indus_business_traveller_booking_idx ON indus_private.business_travellers(booking_id);
CREATE TABLE IF NOT EXISTS indus_private.business_enquiry_notes (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 enquiry_id uuid NOT NULL REFERENCES public.indus_enquiries(id) ON DELETE RESTRICT,
 body text NOT NULL CHECK (length(btrim(body)) BETWEEN 1 AND 10000),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 created_by uuid
);
CREATE INDEX IF NOT EXISTS indus_business_notes_enquiry_idx ON indus_private.business_enquiry_notes(enquiry_id,created_at);
CREATE TABLE IF NOT EXISTS indus_private.business_email_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 enquiry_id uuid NOT NULL REFERENCES public.indus_enquiries(id) ON DELETE RESTRICT,
 kind text NOT NULL CHECK (kind IN ('notification','reply')),
 recipients jsonb NOT NULL CHECK (jsonb_typeof(recipients)='array'),
 subject text NOT NULL CHECK (length(subject)<=500),
 body text NOT NULL DEFAULT '' CHECK (length(body)<=16000),
 status text NOT NULL CHECK (status IN ('pending','accepted','failed','skipped')),
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 updated_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 created_by uuid
);
CREATE INDEX IF NOT EXISTS indus_business_email_enquiry_idx ON indus_private.business_email_events(enquiry_id,created_at DESC);

-- Business data is accessible only through the existing admin membership check or the
-- server-token-protected submission RPC. No new service_role key is required.
ALTER TABLE public.indus_enquiries ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.indus_enquiries FROM PUBLIC, anon, authenticated;
DO $$ DECLARE t text; BEGIN
 FOREACH t IN ARRAY ARRAY['business_customers','business_bookings','business_payments','business_travellers','business_enquiry_notes','business_email_events'] LOOP
  EXECUTE format('ALTER TABLE indus_private.%I ENABLE ROW LEVEL SECURITY',t);
  EXECUTE format('REVOKE ALL ON indus_private.%I FROM PUBLIC, anon, authenticated',t);
 END LOOP;
END $$;

CREATE OR REPLACE FUNCTION indus_private.business_valid_email(p_email text) RETURNS boolean
 LANGUAGE sql IMMUTABLE SET search_path TO '' AS $$
 SELECT coalesce(length(p_email)<=254 AND p_email ~ '^[A-Za-z0-9.!#$%&''*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$',false)
$$;
CREATE OR REPLACE FUNCTION indus_private.business_check_token(p_token text) RETURNS void
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE h text; BEGIN
 SELECT token_hash INTO h FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
END $$;
CREATE OR REPLACE FUNCTION indus_private.business_customer_for(p_form jsonb) RETURNS uuid
 LANGUAGE plpgsql SET search_path TO '' AS $$
DECLARE cid uuid; em text:=lower(btrim(p_form->>'email')); nm text:=btrim(p_form->>'name'); ph text; co text; BEGIN
 IF NOT indus_private.business_valid_email(em) THEN RETURN NULL; END IF;
 IF nm IS NULL OR nm='' THEN nm:=left(coalesce(nullif(btrim(p_form->>'title'),''),em),240); END IF;
 ph:=left(coalesce(nullif(p_form->>'phone',''),substring(p_form->>'message' from '(?im)^Phone[ \t]*/?[ \t]*WhatsApp:[ \t]*([^\r\n]+)'),''),100);
 co:=left(coalesce(nullif(p_form->>'country',''),substring(p_form->>'message' from '(?im)^Country:[ \t]*([^\r\n]+)'),''),120);
 INSERT INTO indus_private.business_customers(email,name,phone,country) VALUES(em,left(nm,240),ph,co) ON CONFLICT(email) DO NOTHING;
 SELECT id INTO STRICT cid FROM indus_private.business_customers WHERE email=em;
 RETURN cid;
END $$;
CREATE OR REPLACE FUNCTION indus_private.business_form(p_form jsonb) RETURNS jsonb
 LANGUAGE plpgsql IMMUTABLE SET search_path TO '' AS $$
BEGIN
 IF jsonb_typeof(p_form) IS DISTINCT FROM 'object' OR octet_length(p_form::text)>20000 OR coalesce(p_form->>'kind','') NOT IN ('contact','trip_plan','adventure') OR jsonb_typeof(p_form->'name') IS DISTINCT FROM 'string' OR length(btrim(coalesce(p_form->>'name',''))) NOT BETWEEN 1 AND 240 OR jsonb_typeof(p_form->'message') IS DISTINCT FROM 'string' OR length(coalesce(p_form->>'message',''))>10000 OR length(btrim(coalesce(p_form->>'message',''))) NOT BETWEEN 5 AND 10000 OR jsonb_typeof(p_form->'email') IS DISTINCT FROM 'string' OR NOT indus_private.business_valid_email(btrim(p_form->>'email')) OR p_form->'consent' IS DISTINCT FROM 'true'::jsonb THEN
  RAISE EXCEPTION 'Invalid enquiry fields' USING ERRCODE='22023';
 END IF;
 -- Persist only submitted form fields, not client-supplied status, owner, credentials or metadata.
 RETURN jsonb_build_object('kind',p_form->>'kind','name',btrim(p_form->>'name'),'email',lower(btrim(p_form->>'email')),'message',p_form->>'message','consent',true);
END $$;

-- Backfill existing enquiries with valid email addresses. Original form data/status is unchanged.
DO $$ DECLARE r record; cid uuid; BEGIN
 FOR r IN SELECT id,form_data FROM public.indus_enquiries WHERE customer_id IS NULL AND indus_private.business_valid_email(lower(btrim(form_data->>'email'))) ORDER BY created_at,id LOOP
  cid:=indus_private.business_customer_for(r.form_data);
  UPDATE public.indus_enquiries SET customer_id=cid WHERE id=r.id;
 END LOOP;
END $$;

-- All three website forms save the enquiry and its email event atomically before SMTP.
-- Preserve the inspected 30/hour global and 3/hour sender spam limits, even if email is disabled.
CREATE OR REPLACE FUNCTION public.indus_business_submit(p_token text,p_form jsonb) RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE f jsonb; cfg jsonb; cipher text; w timestamptz:=date_trunc('hour',clock_timestamp()); sender text; n integer; m integer; fingerprint text; eid uuid; cid uuid; event_id uuid; dest jsonb; state text; label text; BEGIN
 PERFORM indus_private.business_check_token(p_token);
 f:=indus_private.business_form(p_form);
 fingerprint:=encode(sha256(convert_to(f::text,'UTF8')),'hex');
 PERFORM pg_advisory_xact_lock(870018);
 SELECT id INTO eid FROM public.indus_enquiries WHERE submission_hash=fingerprint AND created_at>clock_timestamp()-interval '10 minutes' ORDER BY created_at DESC LIMIT 1;
 IF eid IS NOT NULL THEN RETURN jsonb_build_object('id',eid,'duplicate',true,'send',false); END IF;
 sender:='sender:'||encode(sha256(convert_to(f->>'email','UTF8')),'hex');
 DELETE FROM indus_private.email_quota WHERE window_start<w-interval '24 hours';
 SELECT used INTO n FROM indus_private.email_quota WHERE window_start=w AND scope='global';
 SELECT used INTO m FROM indus_private.email_quota WHERE window_start=w AND scope=sender;
 IF coalesce(n,0)>=30 OR coalesce(m,0)>=3 THEN RETURN '{"limited":true}'::jsonb; END IF;
 INSERT INTO indus_private.email_quota(window_start,scope,used) VALUES(w,'global',1),(w,sender,1) ON CONFLICT(window_start,scope) DO UPDATE SET used=indus_private.email_quota.used+1;
 SELECT settings,provider_cipher INTO STRICT cfg,cipher FROM indus_private.email_configuration WHERE id;
 dest:=CASE WHEN jsonb_typeof(cfg->'recipients')='array' THEN cfg->'recipients' ELSE '[]'::jsonb END;
 state:=CASE WHEN cfg->>(f->>'kind')='true' AND jsonb_array_length(dest)>0 THEN 'pending' ELSE 'skipped' END;
 cid:=indus_private.business_customer_for(f);
 eid:=gen_random_uuid(); event_id:=gen_random_uuid();
 label:=CASE f->>'kind' WHEN 'contact' THEN 'Contact enquiry' WHEN 'adventure' THEN 'Adventure enquiry' ELSE 'Trip plan request' END;
 INSERT INTO public.indus_enquiries(id,source,form_data,status,created_at,updated_at,customer_id,submission_hash,email_status)
 VALUES(eid,f->>'kind',f,'new',clock_timestamp(),clock_timestamp(),cid,fingerprint,state);
 INSERT INTO indus_private.business_email_events(id,enquiry_id,kind,recipients,subject,status)
 VALUES(event_id,eid,'notification',CASE WHEN state='pending' THEN dest ELSE '[]'::jsonb END,'Indus website — '||label,state);
 RETURN jsonb_build_object('id',eid,'event_id',event_id,'send',state='pending','recipients',CASE WHEN state='pending' THEN dest ELSE '[]'::jsonb END,'provider_cipher',CASE WHEN state='pending' THEN cipher ELSE NULL END);
END $$;

CREATE OR REPLACE FUNCTION indus_private.business_finish_email(p_event uuid,p_status text,p_kind text DEFAULT NULL) RETURNS void
 LANGUAGE plpgsql SET search_path TO '' AS $$
DECLARE ev indus_private.business_email_events%ROWTYPE; BEGIN
 IF p_status IS NULL OR p_status NOT IN ('accepted','failed') THEN RAISE EXCEPTION 'Invalid email result'; END IF;
 SELECT * INTO STRICT ev FROM indus_private.business_email_events WHERE id=p_event FOR UPDATE;
 IF p_kind IS NOT NULL AND ev.kind<>p_kind THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 IF ev.status=p_status THEN RETURN; END IF;
 IF ev.status<>'pending' THEN RAISE EXCEPTION 'Email already finalized'; END IF;
 UPDATE indus_private.business_email_events SET status=p_status,updated_at=clock_timestamp() WHERE id=ev.id;
 IF ev.kind='notification' THEN
  -- A late result from an older send must not overwrite a more recent retry.
  UPDATE public.indus_enquiries e SET email_status=p_status,updated_at=clock_timestamp() WHERE e.id=ev.enquiry_id AND NOT EXISTS(SELECT 1 FROM indus_private.business_email_events x WHERE x.enquiry_id=e.id AND x.kind='notification' AND (x.created_at,x.id)>(ev.created_at,ev.id));
 ELSIF p_status='accepted' THEN
  UPDATE public.indus_enquiries SET status=CASE WHEN status IN ('new','contacted','in_progress') THEN 'replied' ELSE status END,updated_at=clock_timestamp() WHERE id=ev.enquiry_id;
 END IF;
END $$;
CREATE OR REPLACE FUNCTION public.indus_business_email_result(p_token text,p_event uuid,p_status text) RETURNS boolean
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN PERFORM indus_private.business_check_token(p_token); PERFORM indus_private.business_finish_email(p_event,p_status,'notification'); RETURN true; END $$;

CREATE OR REPLACE VIEW indus_private.business_booking_summary AS
 SELECT b.*,c.name AS customer_name,c.email AS customer_email,coalesce(p.paid,0)::numeric(14,2) AS paid,(b.total-coalesce(p.paid,0))::numeric(14,2) AS balance
 FROM indus_private.business_bookings b JOIN indus_private.business_customers c ON c.id=b.customer_id
 LEFT JOIN LATERAL (SELECT sum(amount) AS paid FROM indus_private.business_payments WHERE booking_id=b.id AND voided_at IS NULL) p ON true;
REVOKE ALL ON indus_private.business_booking_summary FROM PUBLIC,anon,authenticated;

-- Admin operations are separated from CMS content writes. All calls verify actual JWT membership.
CREATE OR REPLACE FUNCTION public.indus_business(p_action text,p_data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE q text; st text; src text; v text; offset_rows integer; n bigint; rows_json jsonb; rid uuid; cid uuid; eid uuid; bid uuid; pid uuid; expected timestamptz; e public.indus_enquiries%ROWTYPE; c indus_private.business_customers%ROWTYPE; b indus_private.business_bookings%ROWTYPE; pm indus_private.business_payments%ROWTYPE; f jsonb; d1 date; d2 date; total_amount numeric; already_paid numeric; amount_value numeric; size_value integer; curr text; cfg jsonb; cipher text; dest jsonb; subject_text text; body_text text; event_id uuid; result jsonb; existing_event indus_private.business_email_events%ROWTYPE; BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin access required' USING ERRCODE='42501'; END IF;
 IF jsonb_typeof(p_data) IS DISTINCT FROM 'object' OR octet_length(p_data::text)>32000 THEN RAISE EXCEPTION 'Invalid request'; END IF;
 IF p_action='summary' THEN
  RETURN jsonb_build_object('enquiries',(SELECT count(*) FROM public.indus_enquiries WHERE archived_at IS NULL),'enquiry_sources',coalesce((SELECT jsonb_object_agg(breakdown.source,breakdown.n) FROM (SELECT source,count(*) AS n FROM public.indus_enquiries WHERE archived_at IS NULL GROUP BY source) AS breakdown),'{}'::jsonb),'bookings',(SELECT count(*) FROM indus_private.business_bookings),'scheduled',(SELECT count(*) FROM indus_private.business_bookings WHERE status IN ('confirmed','completed')),'customers',(SELECT count(*) FROM indus_private.business_customers),'legacy_business_drafts',(SELECT count(*) FROM public.indus_drafts WHERE payload->>'_workspace_bucket' LIKE 'Bookings/%' OR payload->>'_workspace_bucket' LIKE 'Customers/%'));
 END IF;
 IF p_action='legacy' THEN
  RETURN coalesce((SELECT jsonb_agg(jsonb_build_object('key',d.content_key,'title',d.title,'module',d.payload->>'_workspace_bucket','record',d.payload,'updated_at',d.updated_at) ORDER BY d.updated_at DESC) FROM public.indus_drafts d WHERE d.payload->>'_workspace_bucket' LIKE 'Bookings/%' OR d.payload->>'_workspace_bucket' LIKE 'Customers/%'),'[]'::jsonb);
 END IF;
 IF p_action='list' THEN
  v:=p_data->>'view'; q:=lower(left(btrim(coalesce(p_data->>'search','')),200)); st:=coalesce(p_data->>'status',''); src:=coalesce(p_data->>'source','');
  offset_rows:=greatest(0,least(coalesce((p_data->>'page')::integer,0),100000))*50;
  IF v='enquiries' THEN
   WITH filtered AS (SELECT e0.id,e0.source,e0.status,e0.created_at,e0.updated_at,e0.archived_at,e0.email_status,e0.customer_id,coalesce(e0.form_data->>'name',e0.form_data->>'title') AS name,e0.form_data->>'email' AS email,left(coalesce(e0.form_data->>'message',e0.form_data->>'description',''),240) AS preview,CASE WHEN p_data->>'full'='true' THEN e0.form_data ELSE NULL END AS form_data FROM public.indus_enquiries e0 WHERE (src='' OR e0.source=src) AND (CASE WHEN st='archived' THEN e0.archived_at IS NOT NULL ELSE e0.archived_at IS NULL AND (st='' OR e0.status=st) END) AND (q='' OR strpos(lower(e0.form_data::text),q)>0)), page_rows AS (SELECT * FROM filtered ORDER BY created_at DESC,id DESC LIMIT 50 OFFSET offset_rows)
   SELECT (SELECT count(*) FROM filtered),coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.created_at DESC,x.id DESC) FROM page_rows x),'[]'::jsonb) INTO n,rows_json;
  ELSIF v='customers' THEN
   WITH filtered AS (SELECT c0.id,c0.name,c0.email,c0.phone,c0.country,c0.created_at,c0.updated_at,CASE WHEN p_data->>'full'='true' THEN c0.notes ELSE NULL END AS notes FROM indus_private.business_customers c0 WHERE q='' OR strpos(lower(concat_ws(' ',c0.name,c0.email,c0.phone,c0.country)),q)>0), page_rows AS (SELECT * FROM filtered ORDER BY created_at DESC,id DESC LIMIT 50 OFFSET offset_rows)
   SELECT (SELECT count(*) FROM filtered),coalesce((SELECT jsonb_agg(to_jsonb(x)||jsonb_build_object('enquiries',(SELECT count(*) FROM public.indus_enquiries e0 WHERE e0.customer_id=x.id),'bookings',(SELECT count(*) FROM indus_private.business_bookings b0 WHERE b0.customer_id=x.id)) ORDER BY x.created_at DESC,x.id DESC) FROM page_rows x),'[]'::jsonb) INTO n,rows_json;
  ELSIF v='bookings' THEN
   WITH filtered AS (SELECT * FROM indus_private.business_booking_summary x WHERE (st='' OR x.status=st) AND (q='' OR strpos(lower(concat_ws(' ',x.id::text,x.trip,x.customer_name,x.customer_email)),q)>0)), page_rows AS (SELECT * FROM filtered ORDER BY created_at DESC,id DESC LIMIT 50 OFFSET offset_rows)
   SELECT (SELECT count(*) FROM filtered),coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.created_at DESC,x.id DESC) FROM page_rows x),'[]'::jsonb) INTO n,rows_json;
  ELSE RAISE EXCEPTION 'Invalid view'; END IF;
  RETURN jsonb_build_object('rows',rows_json,'total',n,'pageSize',50);
 END IF;
 IF p_action='calendar' THEN
  d1:=date_trunc('month',(p_data->>'month')::date)::date; d2:=(d1+interval '1 month')::date;
  IF d1 IS NULL OR NOT isfinite(d1) THEN RAISE EXCEPTION 'Invalid month'; END IF;
  RETURN coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY departure,id) FROM indus_private.business_booking_summary x WHERE x.status IN ('confirmed','completed') AND x.departure<d2 AND x.return_date>=d1),'[]'::jsonb);
 END IF;
 rid:=nullif(p_data->>'id','')::uuid;
 IF p_action='enquiry' THEN
  SELECT * INTO STRICT e FROM public.indus_enquiries WHERE id=rid;
  RETURN jsonb_build_object('record',to_jsonb(e),'customer',(SELECT to_jsonb(c0) FROM indus_private.business_customers c0 WHERE c0.id=e.customer_id),'booking',(SELECT to_jsonb(x) FROM indus_private.business_booking_summary x WHERE x.enquiry_id=e.id),'notes',coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.created_at,x.id) FROM indus_private.business_enquiry_notes x WHERE x.enquiry_id=e.id),'[]'::jsonb),'emails',coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.created_at DESC,x.id) FROM indus_private.business_email_events x WHERE x.enquiry_id=e.id),'[]'::jsonb));
 ELSIF p_action='customer' THEN
  SELECT * INTO STRICT c FROM indus_private.business_customers WHERE id=rid;
  RETURN jsonb_build_object('record',to_jsonb(c),'enquiries',coalesce((SELECT jsonb_agg(jsonb_build_object('id',x.id,'source',x.source,'status',x.status,'created_at',x.created_at,'preview',left(coalesce(x.form_data->>'message',x.form_data->>'description',''),240)) ORDER BY x.created_at DESC) FROM public.indus_enquiries x WHERE x.customer_id=c.id),'[]'::jsonb),'bookings',coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.departure DESC) FROM indus_private.business_booking_summary x WHERE x.customer_id=c.id),'[]'::jsonb));
 ELSIF p_action='booking' THEN
  SELECT to_jsonb(x) INTO STRICT result FROM indus_private.business_booking_summary x WHERE x.id=rid;
  RETURN jsonb_build_object('record',result,'payments',coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.paid_on DESC,x.created_at DESC) FROM indus_private.business_payments x WHERE x.booking_id=rid),'[]'::jsonb),'travellers',coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.created_at,x.id) FROM indus_private.business_travellers x WHERE x.booking_id=rid),'[]'::jsonb));
 END IF;
 IF p_action='enquiry_create' THEN
  f:=indus_private.business_form(p_data->'form'); cid:=indus_private.business_customer_for(f); eid:=coalesce(rid,gen_random_uuid());
  INSERT INTO public.indus_enquiries(id,source,form_data,status,created_at,updated_at,customer_id,email_status) VALUES(eid,f->>'kind',f,'new',clock_timestamp(),clock_timestamp(),cid,'not_recorded') ON CONFLICT(id) DO NOTHING;
  RETURN jsonb_build_object('id',eid);
 ELSIF p_action='enquiry_update' THEN
  SELECT * INTO STRICT e FROM public.indus_enquiries WHERE id=rid FOR UPDATE;
  IF e.updated_at IS DISTINCT FROM (p_data->>'expected')::timestamptz THEN RAISE EXCEPTION 'Record changed. Reload.' USING ERRCODE='40001'; END IF;
  st:=p_data->>'status'; IF st IS NULL OR st NOT IN ('new','contacted','in_progress','replied','quotation_sent','accepted','closed') OR jsonb_typeof(p_data->'archived') IS DISTINCT FROM 'boolean' THEN RAISE EXCEPTION 'Invalid enquiry status'; END IF;
  UPDATE public.indus_enquiries SET status=st,archived_at=CASE WHEN (p_data->>'archived')::boolean THEN coalesce(e.archived_at,clock_timestamp()) ELSE NULL END,updated_at=clock_timestamp() WHERE id=rid;
  RETURN jsonb_build_object('id',rid);
 ELSIF p_action='enquiry_note' THEN
  eid:=(p_data->>'enquiry_id')::uuid;
  INSERT INTO indus_private.business_enquiry_notes(id,enquiry_id,body,created_by) VALUES(coalesce(rid,gen_random_uuid()),eid,btrim(p_data->>'body'),auth.uid()) ON CONFLICT(id) DO NOTHING;
  RETURN jsonb_build_object('id',eid);
 ELSIF p_action='customer_save' THEN
  IF NOT indus_private.business_valid_email(lower(btrim(p_data->>'email'))) THEN RAISE EXCEPTION 'Invalid email'; END IF;
  IF rid IS NULL THEN
   INSERT INTO indus_private.business_customers(email,name,phone,country,notes) VALUES(lower(btrim(p_data->>'email')),btrim(p_data->>'name'),coalesce(p_data->>'phone',''),coalesce(p_data->>'country',''),coalesce(p_data->>'notes','')) RETURNING id INTO rid;
  ELSE
   SELECT * INTO STRICT c FROM indus_private.business_customers WHERE id=rid FOR UPDATE;
   IF c.updated_at IS DISTINCT FROM (p_data->>'expected')::timestamptz THEN RAISE EXCEPTION 'Record changed. Reload.' USING ERRCODE='40001'; END IF;
   UPDATE indus_private.business_customers SET email=lower(btrim(p_data->>'email')),name=btrim(p_data->>'name'),phone=coalesce(p_data->>'phone',''),country=coalesce(p_data->>'country',''),notes=coalesce(p_data->>'notes',''),updated_at=clock_timestamp() WHERE id=rid;
  END IF;
  RETURN jsonb_build_object('id',rid);
 ELSIF p_action='enquiry_link' THEN
  SELECT * INTO STRICT e FROM public.indus_enquiries WHERE id=rid FOR UPDATE;
  IF e.updated_at IS DISTINCT FROM (p_data->>'expected')::timestamptz THEN RAISE EXCEPTION 'Record changed. Reload.' USING ERRCODE='40001'; END IF;
  cid:=(p_data->>'customer_id')::uuid;
  IF EXISTS(SELECT 1 FROM indus_private.business_bookings WHERE enquiry_id=rid) THEN RAISE EXCEPTION 'Booking already linked'; END IF;
  UPDATE public.indus_enquiries SET customer_id=cid,updated_at=clock_timestamp() WHERE id=rid;
  RETURN jsonb_build_object('id',rid);
 ELSIF p_action='booking_save' THEN
  eid:=nullif(p_data->>'enquiry_id','')::uuid; cid:=nullif(p_data->>'customer_id','')::uuid; d1:=(p_data->>'departure')::date; d2:=(p_data->>'return_date')::date; size_value:=(p_data->>'travellers')::integer; curr:=upper(btrim(p_data->>'currency')); total_amount:=(p_data->>'total')::numeric; st:=p_data->>'status';
  IF d1 IS NULL OR d2 IS NULL OR NOT isfinite(d1) OR NOT isfinite(d2) OR d2<d1 OR size_value IS NULL OR size_value NOT BETWEEN 1 AND 10000 OR curr IS NULL OR curr !~ '^[A-Z]{3}$' OR total_amount IS NULL OR total_amount::text IN ('NaN','Infinity','-Infinity') OR total_amount<0 OR total_amount>999999999999.99 OR scale(total_amount)>2 OR st IS NULL OR st NOT IN ('pending','confirmed','completed','cancelled') THEN RAISE EXCEPTION 'Invalid booking fields'; END IF;
  IF rid IS NOT NULL AND EXISTS(SELECT 1 FROM indus_private.business_bookings WHERE id=rid) THEN
   SELECT * INTO STRICT b FROM indus_private.business_bookings WHERE id=rid FOR UPDATE;
   IF b.updated_at IS DISTINCT FROM (p_data->>'expected')::timestamptz THEN RAISE EXCEPTION 'Record changed. Reload.' USING ERRCODE='40001'; END IF;
   SELECT coalesce(sum(amount),0) INTO already_paid FROM indus_private.business_payments WHERE booking_id=rid AND voided_at IS NULL;
   IF total_amount<already_paid OR (curr<>b.currency AND EXISTS(SELECT 1 FROM indus_private.business_payments WHERE booking_id=rid)) THEN RAISE EXCEPTION 'Payment history conflicts with the price or currency'; END IF;
   IF size_value<(SELECT count(*) FROM indus_private.business_travellers WHERE booking_id=rid) THEN RAISE EXCEPTION 'Group size is smaller than the recorded travellers'; END IF;
   IF (b.status='cancelled' AND st<>'cancelled') OR (b.status='completed' AND st NOT IN ('completed','cancelled')) OR (st='completed' AND b.status NOT IN ('confirmed','completed')) THEN RAISE EXCEPTION 'Invalid booking status transition'; END IF;
   UPDATE indus_private.business_bookings SET trip=btrim(p_data->>'trip'),departure=d1,return_date=d2,travellers=size_value,currency=curr,total=total_amount,status=st,notes=coalesce(p_data->>'notes',''),updated_at=clock_timestamp() WHERE id=rid;
  ELSE
   IF p_data->>'expected' IS NOT NULL THEN RAISE EXCEPTION 'Record missing. Reload.' USING ERRCODE='40001'; END IF;
   IF st NOT IN ('pending','confirmed') THEN RAISE EXCEPTION 'New bookings must be pending or confirmed'; END IF;
   IF eid IS NOT NULL THEN
    SELECT * INTO STRICT e FROM public.indus_enquiries WHERE id=eid FOR UPDATE;
    IF e.customer_id IS NULL OR e.archived_at IS NOT NULL THEN RAISE EXCEPTION 'Link an active enquiry to a customer first'; END IF;
    cid:=e.customer_id;
    SELECT id INTO bid FROM indus_private.business_bookings WHERE enquiry_id=eid;
    IF bid IS NOT NULL THEN RETURN jsonb_build_object('id',bid,'existing',true); END IF;
   END IF;
   IF cid IS NULL THEN RAISE EXCEPTION 'Customer required'; END IF;
   rid:=coalesce(rid,gen_random_uuid());
   INSERT INTO indus_private.business_bookings(id,enquiry_id,customer_id,trip,departure,return_date,travellers,currency,total,status,notes,created_by) VALUES(rid,eid,cid,btrim(p_data->>'trip'),d1,d2,size_value,curr,total_amount,st,coalesce(p_data->>'notes',''),auth.uid());
  END IF;
  RETURN jsonb_build_object('id',rid);
 ELSIF p_action='payment_add' THEN
  bid:=(p_data->>'booking_id')::uuid;
  SELECT * INTO STRICT b FROM indus_private.business_bookings WHERE id=bid FOR UPDATE;
  IF rid IS NOT NULL AND EXISTS(SELECT 1 FROM indus_private.business_payments WHERE id=rid AND booking_id=bid) THEN RETURN jsonb_build_object('id',bid); END IF;
  IF b.status='cancelled' THEN RAISE EXCEPTION 'Cannot record a new payment for a cancelled booking'; END IF;
  amount_value:=(p_data->>'amount')::numeric; d1:=(p_data->>'paid_on')::date;
  SELECT coalesce(sum(amount),0) INTO already_paid FROM indus_private.business_payments WHERE booking_id=bid AND voided_at IS NULL;
  IF amount_value IS NULL OR amount_value::text IN ('NaN','Infinity','-Infinity') OR amount_value<=0 OR scale(amount_value)>2 OR already_paid+amount_value>b.total OR d1 IS NULL OR NOT isfinite(d1) THEN RAISE EXCEPTION 'Invalid payment or amount exceeds balance'; END IF;
  INSERT INTO indus_private.business_payments(id,booking_id,amount,paid_on,method,reference,notes,created_by) VALUES(coalesce(rid,gen_random_uuid()),bid,amount_value,d1,btrim(p_data->>'method'),coalesce(p_data->>'reference',''),coalesce(p_data->>'notes',''),auth.uid());
  RETURN jsonb_build_object('id',bid);
 ELSIF p_action='payment_void' THEN
  SELECT booking_id INTO STRICT bid FROM indus_private.business_payments WHERE id=rid;
  PERFORM 1 FROM indus_private.business_bookings WHERE id=bid FOR UPDATE;
  IF length(btrim(coalesce(p_data->>'reason',''))) NOT BETWEEN 1 AND 1000 THEN RAISE EXCEPTION 'A correction reason is required'; END IF;
  UPDATE indus_private.business_payments SET voided_at=clock_timestamp(),void_reason=btrim(p_data->>'reason'),voided_by=auth.uid() WHERE id=rid AND voided_at IS NULL;
  RETURN jsonb_build_object('id',bid);
 ELSIF p_action='traveller_add' THEN
  bid:=(p_data->>'booking_id')::uuid; SELECT * INTO STRICT b FROM indus_private.business_bookings WHERE id=bid FOR UPDATE;
  IF rid IS NOT NULL AND EXISTS(SELECT 1 FROM indus_private.business_travellers WHERE id=rid AND booking_id=bid) THEN RETURN jsonb_build_object('id',bid); END IF;
  IF b.status IN ('cancelled','completed') OR (SELECT count(*) FROM indus_private.business_travellers WHERE booking_id=bid)>=b.travellers THEN RAISE EXCEPTION 'Cannot add more travellers'; END IF;
  INSERT INTO indus_private.business_travellers(id,booking_id,name,notes) VALUES(coalesce(rid,gen_random_uuid()),bid,btrim(p_data->>'name'),coalesce(p_data->>'notes',''));
  RETURN jsonb_build_object('id',bid);
 ELSIF p_action='traveller_remove' THEN
  SELECT booking_id INTO STRICT bid FROM indus_private.business_travellers WHERE id=rid;
  SELECT * INTO STRICT b FROM indus_private.business_bookings WHERE id=bid FOR UPDATE;
  IF b.status IN ('completed','cancelled') THEN RAISE EXCEPTION 'Historical traveller list is locked'; END IF;
  DELETE FROM indus_private.business_travellers WHERE id=rid; RETURN jsonb_build_object('id',bid);
 ELSIF p_action IN ('retry_claim','reply_claim') THEN
  SELECT * INTO STRICT e FROM public.indus_enquiries WHERE id=rid FOR UPDATE;
  event_id:=coalesce(nullif(p_data->>'operation_id','')::uuid,gen_random_uuid());
  SELECT * INTO existing_event FROM indus_private.business_email_events WHERE id=event_id;
  IF FOUND THEN
   IF existing_event.enquiry_id<>rid OR existing_event.kind<>(CASE WHEN p_action='retry_claim' THEN 'notification' ELSE 'reply' END) THEN RAISE EXCEPTION 'Invalid email operation'; END IF;
   RETURN jsonb_build_object('duplicate',true,'status',existing_event.status,'event_id',event_id);
  END IF;
  SELECT settings,provider_cipher INTO STRICT cfg,cipher FROM indus_private.email_configuration WHERE id;
  IF p_action='retry_claim' THEN
   IF e.email_status NOT IN ('failed','skipped','pending','not_recorded') THEN RAISE EXCEPTION 'Notification already accepted'; END IF;
   IF EXISTS(SELECT 1 FROM indus_private.business_email_events WHERE enquiry_id=rid AND kind='notification' AND status='pending' AND created_at>clock_timestamp()-interval '3 minutes') THEN RAISE EXCEPTION 'Email attempt still in progress'; END IF;
   IF cfg->>e.source IS DISTINCT FROM 'true' OR jsonb_typeof(cfg->'recipients') IS DISTINCT FROM 'array' OR jsonb_array_length(cfg->'recipients')=0 THEN RAISE EXCEPTION 'Enable notifications in Email Settings first'; END IF;
   dest:=cfg->'recipients'; subject_text:='Indus website — '||CASE e.source WHEN 'contact' THEN 'Contact enquiry' WHEN 'adventure' THEN 'Adventure enquiry' ELSE 'Trip plan request' END;
   body_text:=left(concat_ws(E'\n','Name: '||coalesce(e.form_data->>'name',e.form_data->>'title',''),'Email: '||coalesce(e.form_data->>'email',''),'Received: '||e.created_at::text,'',coalesce(e.form_data->>'message',e.form_data->>'description','')),16000);
   UPDATE public.indus_enquiries SET email_status='pending',updated_at=clock_timestamp() WHERE id=rid;
   v:='notification';
  ELSE
   IF NOT indus_private.business_valid_email(e.form_data->>'email') THEN RAISE EXCEPTION 'No valid reply address'; END IF;
   dest:=jsonb_build_array(e.form_data->>'email'); subject_text:=btrim(p_data->>'subject'); body_text:=btrim(p_data->>'body');
   IF length(coalesce(subject_text,'')) NOT BETWEEN 1 AND 300 OR subject_text ~ '[\r\n]' OR length(coalesce(body_text,'')) NOT BETWEEN 1 AND 10000 THEN RAISE EXCEPTION 'Invalid reply'; END IF;
   v:='reply';
  END IF;
  INSERT INTO indus_private.business_email_events(id,enquiry_id,kind,recipients,subject,body,status,created_by) VALUES(event_id,rid,v,dest,subject_text,body_text,'pending',auth.uid());
  RETURN jsonb_build_object('event_id',event_id,'recipients',dest,'subject',subject_text,'body',body_text,'provider_cipher',cipher,'reply_to',CASE WHEN v='notification' THEN e.form_data->>'email' ELSE NULL END);
 ELSIF p_action='email_finish' THEN
  PERFORM indus_private.business_finish_email(rid,p_data->>'status'); RETURN '{"ok":true}'::jsonb;
 END IF;
 RAISE EXCEPTION 'Unknown business operation' USING ERRCODE='22023';
END $$;

-- The original workspace RPC stays compatible; counts no longer refer to generic drafts.
CREATE OR REPLACE FUNCTION public.indus_workspace_read() RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin access required' USING ERRCODE='42501'; END IF;
 RETURN jsonb_build_object(
 'drafts',COALESCE((SELECT jsonb_agg(to_jsonb(d) ORDER BY d.content_key) FROM public.indus_drafts d),'[]'::jsonb),
 'publishedKeys',COALESCE((SELECT jsonb_agg(p.content_key) FROM public.indus_published p),'[]'::jsonb),
 'media',COALESCE((SELECT jsonb_agg(to_jsonb(m) ORDER BY m.created_at) FROM public.indus_media m),'[]'::jsonb),
 'enquiries',COALESCE((SELECT jsonb_agg(to_jsonb(e) ORDER BY e.created_at) FROM public.indus_enquiries e),'[]'::jsonb),
 'versions',COALESCE((SELECT jsonb_agg(to_jsonb(v) ORDER BY v.saved_at) FROM public.indus_content_versions v),'[]'::jsonb),
 'businessCounts',public.indus_business('summary','{}'::jsonb));
END $$;
-- Explicit EXECUTE grants; helper functions must never be exposed as public RPCs.
REVOKE ALL ON FUNCTION indus_private.business_valid_email(text),indus_private.business_check_token(text),indus_private.business_customer_for(jsonb),indus_private.business_form(jsonb),indus_private.business_finish_email(uuid,text,text) FROM PUBLIC,anon,authenticated;
REVOKE ALL ON FUNCTION public.indus_business_submit(text,jsonb),public.indus_business_email_result(text,uuid,text),public.indus_business(text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_business_submit(text,jsonb),public.indus_business_email_result(text,uuid,text) TO anon;
GRANT EXECUTE ON FUNCTION public.indus_business(text,jsonb) TO authenticated;
NOTIFY pgrst,'reload schema';
COMMIT;
