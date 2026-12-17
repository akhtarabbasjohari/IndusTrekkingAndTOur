-- Apply once before deploying both applications. Existing historical ambiguous failures become unconfirmed.
BEGIN;
SET LOCAL lock_timeout='10s';
SET LOCAL statement_timeout='120s';
ALTER TABLE indus_private.business_email_events ADD COLUMN IF NOT EXISTS provider text NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS message_id text NOT NULL DEFAULT '', ADD COLUMN IF NOT EXISTS error_code text NOT NULL DEFAULT '';
ALTER TABLE indus_private.business_email_events DROP CONSTRAINT business_email_events_status_check;
ALTER TABLE indus_private.business_email_events ADD CONSTRAINT business_email_events_status_check CHECK(status IN ('pending','accepted','failed','skipped','unconfirmed','delivered','bounced'));
ALTER TABLE public.indus_enquiries DROP CONSTRAINT indus_business_email_status;
ALTER TABLE public.indus_enquiries ADD CONSTRAINT indus_business_email_status CHECK(email_status IN ('not_recorded','pending','accepted','failed','skipped','unconfirmed','delivered','bounced'));
UPDATE indus_private.business_email_events SET status='unconfirmed',error_code='legacy_unknown' WHERE status='failed' AND error_code='';
UPDATE public.indus_enquiries SET email_status='unconfirmed' WHERE email_status='failed' AND NOT EXISTS(SELECT 1 FROM indus_private.business_email_events x WHERE x.enquiry_id=indus_enquiries.id AND x.kind='notification' AND x.status='failed');
CREATE OR REPLACE FUNCTION indus_private.business_finish_email(p_event uuid,p_status text,p_kind text DEFAULT NULL) RETURNS void
 LANGUAGE plpgsql SET search_path TO '' AS $$
DECLARE ev indus_private.business_email_events%ROWTYPE; BEGIN
 IF p_status IS NULL OR p_status NOT IN ('accepted','failed','unconfirmed') THEN RAISE EXCEPTION 'Invalid email result'; END IF;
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
CREATE OR REPLACE FUNCTION indus_private.business_finish_email_v2(p_event uuid,p_status text,p_meta jsonb,p_kind text) RETURNS void
 LANGUAGE plpgsql SET search_path TO '' AS $$
DECLARE old_status text; BEGIN
 SELECT status INTO STRICT old_status FROM indus_private.business_email_events WHERE id=p_event FOR UPDATE;
 PERFORM indus_private.business_finish_email(p_event,p_status,p_kind);
 IF old_status='pending' THEN
 UPDATE indus_private.business_email_events SET provider=CASE WHEN p_meta->>'provider' IN ('gmail','hostinger','zoho','outlook','resend') THEN p_meta->>'provider' ELSE '' END,
 message_id=left(coalesce(p_meta->>'message_id',''),500), error_code=CASE WHEN p_meta->>'reason' IN ('authentication','rate_limited','provider_rejected','provider_uncertain','missing_confirmation','partial_acceptance','recipient_rejected','configuration','connection','unknown') THEN p_meta->>'reason' ELSE '' END,
 subject=CASE WHEN p_kind='notification' AND length(coalesce(p_meta->>'subject','')) BETWEEN 1 AND 500 THEN p_meta->>'subject' ELSE subject END WHERE id=p_event;
 END IF;
END $$;
CREATE OR REPLACE FUNCTION public.indus_business_email_result_v2(p_token text,p_event uuid,p_status text,p_meta jsonb) RETURNS boolean
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN PERFORM indus_private.business_check_token(p_token); PERFORM indus_private.business_finish_email_v2(p_event,p_status,p_meta,'notification'); RETURN true; END $$;
REVOKE ALL ON FUNCTION indus_private.business_finish_email_v2(uuid,text,jsonb,text),public.indus_business_email_result_v2(text,uuid,text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_business_email_result_v2(text,uuid,text,jsonb) TO anon;
CREATE OR REPLACE FUNCTION public.indus_business_email_result(p_token text,p_event uuid,p_status text) RETURNS boolean
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN PERFORM indus_private.business_check_token(p_token); PERFORM indus_private.business_finish_email(p_event,CASE WHEN p_status='failed' THEN 'unconfirmed' ELSE p_status END,'notification'); RETURN true; END $$;

CREATE OR REPLACE FUNCTION public.indus_business(p_action text,p_data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb
 LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE q text; st text; src text; v text; offset_rows integer; n bigint; rows_json jsonb; rid uuid; cid uuid; eid uuid; bid uuid; pid uuid; expected timestamptz; e public.indus_enquiries%ROWTYPE; c indus_private.business_customers%ROWTYPE; b indus_private.business_bookings%ROWTYPE; pm indus_private.business_payments%ROWTYPE; f jsonb; d1 date; d2 date; total_amount numeric; already_paid numeric; amount_value numeric; size_value integer; curr text; cfg jsonb; cipher text; dest jsonb; subject_text text; body_text text; event_id uuid; result jsonb; existing_event indus_private.business_email_events%ROWTYPE; BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin access required' USING ERRCODE='42501'; END IF;
 IF jsonb_typeof(p_data) IS DISTINCT FROM 'object' OR octet_length(p_data::text)>32000 THEN RAISE EXCEPTION 'Invalid request'; END IF;
 IF p_action='email_list' THEN
  q:=lower(left(btrim(coalesce(p_data->>'search','')),200)); st:=coalesce(p_data->>'status','');
  offset_rows:=least(100000,greatest(0,coalesce(nullif(p_data->>'offset','')::integer,0)));
  RETURN jsonb_build_object('counts',(SELECT coalesce(jsonb_object_agg(a.status,a.n),'{}'::jsonb) FROM (SELECT status,count(*) n FROM indus_private.business_email_events GROUP BY status) a),'rows',coalesce((SELECT jsonb_agg(to_jsonb(z) ORDER BY created_at DESC,id DESC) FROM (SELECT id,enquiry_id,kind,recipients,subject,status,created_at,updated_at,provider,message_id,error_code FROM indus_private.business_email_events WHERE (st='' OR status=st) AND (q='' OR strpos(lower(subject||' '||recipients::text),q)>0) ORDER BY created_at DESC,id DESC LIMIT 51 OFFSET offset_rows) z),'[]'::jsonb));
 END IF;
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
   IF e.email_status NOT IN ('failed','skipped','not_recorded') THEN RAISE EXCEPTION 'Notification already accepted'; END IF;
   IF EXISTS(SELECT 1 FROM indus_private.business_email_events WHERE enquiry_id=rid AND kind='notification' AND status='pending' AND created_at>clock_timestamp()-interval '3 minutes') THEN RAISE EXCEPTION 'Email attempt still in progress'; END IF;
   IF cfg->>e.source IS DISTINCT FROM 'true' OR jsonb_typeof(cfg->'recipients') IS DISTINCT FROM 'array' OR jsonb_array_length(cfg->'recipients')=0 THEN RAISE EXCEPTION 'Enable notifications in Email Settings first'; END IF;
   dest:=cfg->'recipients'; subject_text:='Indus website — '||CASE e.source WHEN 'contact' THEN 'Contact enquiry' WHEN 'adventure' THEN 'Adventure enquiry' ELSE 'Trip plan request' END;
   body_text:=left(concat_ws(E'\n','Name: '||coalesce(e.form_data->>'name',e.form_data->>'title',''),'Email: '||coalesce(e.form_data->>'email',''),'Received: '||e.created_at::text,'',coalesce(e.form_data->>'message',e.form_data->>'description','')),16000);
   UPDATE public.indus_enquiries SET email_status='pending',updated_at=clock_timestamp() WHERE id=rid;
   v:='notification';
  ELSE
   IF NOT indus_private.business_valid_email(e.form_data->>'email') THEN RAISE EXCEPTION 'No valid reply address'; END IF;
   dest:=jsonb_build_array(e.form_data->>'email'); subject_text:=btrim(p_data->>'subject'); body_text:=btrim(p_data->>'body');
   IF EXISTS(SELECT 1 FROM indus_private.business_email_events x WHERE x.enquiry_id=rid AND x.kind='reply' AND x.subject=subject_text AND x.body=body_text AND x.status IN ('pending','unconfirmed','accepted','delivered')) THEN RAISE EXCEPTION 'Identical reply already attempted; inspect email history'; END IF;
   IF length(coalesce(subject_text,'')) NOT BETWEEN 1 AND 300 OR subject_text ~ '[\r\n]' OR length(coalesce(body_text,'')) NOT BETWEEN 1 AND 10000 THEN RAISE EXCEPTION 'Invalid reply'; END IF;
   v:='reply';
  END IF;
  INSERT INTO indus_private.business_email_events(id,enquiry_id,kind,recipients,subject,body,status,created_by) VALUES(event_id,rid,v,dest,subject_text,body_text,'pending',auth.uid());
  RETURN jsonb_build_object('event_id',event_id,'recipients',dest,'subject',subject_text,'body',body_text,'provider_cipher',cipher,'reply_to',CASE WHEN v='notification' THEN e.form_data->>'email' ELSE NULL END);
 ELSIF p_action='email_finish' THEN
  PERFORM indus_private.business_finish_email_v2(rid,CASE WHEN p_data->>'status'='failed' AND coalesce(p_data->>'reason','')='' THEN 'unconfirmed' ELSE p_data->>'status' END,p_data,NULL); RETURN '{"ok":true}'::jsonb;
 END IF;
 RAISE EXCEPTION 'Unknown business operation' USING ERRCODE='22023';
END $$;


CREATE OR REPLACE FUNCTION indus_private.notification_candidates()
RETURNS TABLE(kind text,record_id text,revision text,label text,happened timestamptz,severity text)
LANGUAGE sql STABLE SET search_path TO '' AS $$
WITH latest_reply AS (
 SELECT DISTINCT ON (e.enquiry_id) e.enquiry_id,e.status,e.updated_at FROM indus_private.business_email_events e WHERE e.kind='reply' ORDER BY e.enquiry_id,e.created_at DESC,e.id DESC
 ), candidates AS (
 SELECT e.source kind,e.id::text record_id,''::text revision,CASE e.source WHEN 'trip_plan' THEN 'New trip request' WHEN 'adventure' THEN 'New adventure enquiry' ELSE 'New contact message' END label,e.created_at happened,'red' severity FROM public.indus_enquiries e WHERE e.archived_at IS NULL AND e.status='new'
 UNION ALL SELECT 'booking',b.id::text,extract(epoch FROM b.updated_at)::text,'Booking awaiting confirmation',b.updated_at,'amber' FROM indus_private.business_bookings b WHERE b.status='pending'
 UNION ALL SELECT 'departure',b.id::text,b.departure::text,'Upcoming departure: '||left(b.trip,100),(b.departure::timestamp AT TIME ZONE 'Asia/Karachi'),'amber' FROM indus_private.business_bookings b WHERE b.status='confirmed' AND b.departure BETWEEN (now() AT TIME ZONE 'Asia/Karachi')::date AND (now() AT TIME ZONE 'Asia/Karachi')::date+7
 UNION ALL SELECT 'review',d.content_key,extract(epoch FROM d.updated_at)::text,'Guest review awaiting approval',d.updated_at,'amber' FROM public.indus_drafts d WHERE d.kind='guest_review' AND coalesce(d.payload->>'stage',CASE WHEN EXISTS(SELECT 1 FROM public.indus_published p WHERE p.content_key=d.content_key) THEN 'Published' ELSE 'Draft' END)='Draft'
 UNION ALL SELECT 'email',e.id::text,'notification:'||extract(epoch FROM e.updated_at)::text,'Enquiry email needs attention',e.updated_at,'red' FROM public.indus_enquiries e WHERE e.archived_at IS NULL AND e.email_status IN ('failed','unconfirmed','bounced')
 UNION ALL SELECT 'email',r.enquiry_id::text,'reply:'||extract(epoch FROM r.updated_at)::text,'Latest customer reply needs attention',r.updated_at,'red' FROM latest_reply r JOIN public.indus_enquiries e ON e.id=r.enquiry_id WHERE r.status IN ('failed','unconfirmed','bounced') AND e.archived_at IS NULL
 UNION ALL SELECT o.kind,o.kind,extract(epoch FROM o.checked_at)::text,CASE o.kind WHEN 'seo' THEN 'Last completed SEO audit: '||o.count||' findings' WHEN 'search' THEN 'Search Console check failed' WHEN 'analytics' THEN 'Google Analytics check failed' WHEN 'groq_test' THEN 'Groq provider test failed' ELSE 'Backup export failed' END,o.checked_at,CASE WHEN o.kind='seo' THEN 'amber' ELSE 'red' END FROM indus_private.notification_observations o WHERE o.count>0
 ) SELECT c.kind::text,c.record_id::text,c.revision::text,c.label::text,c.happened::timestamptz,c.severity::text FROM candidates c;
$$;
REVOKE ALL ON FUNCTION indus_private.notification_candidates() FROM PUBLIC,anon,authenticated;

NOTIFY pgrst,'reload schema';
COMMIT;
