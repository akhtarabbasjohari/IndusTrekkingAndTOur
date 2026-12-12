-- Optional post-migration database smoke test. All test writes are rolled back
-- by an internal PL/pgSQL subtransaction, even when run as a single DO statement.
-- No email is sent; existing provider settings and tokens are not modified.
DO $$
DECLARE admin_id uuid; cid uuid; eid uuid; bid uuid; pid uuid; second_id uuid; test_email text; r jsonb; f jsonb; k text; test_ref text:=gen_random_uuid()::text;
BEGIN
 IF has_function_privilege('anon','public.indus_business(text,jsonb)','EXECUTE') OR has_table_privilege('anon','public.indus_enquiries','SELECT') OR has_table_privilege('authenticated','public.indus_enquiries','SELECT') THEN RAISE EXCEPTION 'Unexpected direct access'; END IF;
 SELECT user_id INTO admin_id FROM indus_private.admin_members LIMIT 1;
 IF admin_id IS NULL THEN RAISE EXCEPTION 'No registered administrator'; END IF;
 BEGIN
  PERFORM set_config('request.jwt.claim.sub',admin_id::text,true);
  PERFORM set_config('request.jwt.claims',jsonb_build_object('sub',admin_id,'role','authenticated')::text,true);
  IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin test identity not recognized'; END IF;
  test_email:='business-test-'||test_ref||'@example.invalid';
  FOR k IN SELECT unnest(ARRAY['contact','trip_plan','adventure']) LOOP
   f:=jsonb_build_object('kind',k,'name','Database smoke test','email',test_email,'message','Synthetic enquiry; will roll back','consent',true);
   r:=public.indus_business('enquiry_create',jsonb_build_object('id',gen_random_uuid(),'form',f));
   eid:=(r->>'id')::uuid;
   SELECT customer_id INTO cid FROM public.indus_enquiries WHERE id=eid;
   IF cid IS NULL THEN RAISE EXCEPTION 'Missing customer link for %',k; END IF;
  END LOOP;
  IF (SELECT count(*) FROM indus_private.business_customers WHERE email=test_email)<>1 OR (SELECT count(*) FROM public.indus_enquiries WHERE customer_id=cid)<>3 THEN RAISE EXCEPTION 'Customer deduplication failed'; END IF;
  PERFORM public.indus_business('enquiry_note',jsonb_build_object('id',gen_random_uuid(),'enquiry_id',eid,'body','Synthetic note'));
  r:=public.indus_business('enquiry',jsonb_build_object('id',eid));
  IF jsonb_array_length(r->'notes')<>1 THEN RAISE EXCEPTION 'Enquiry note missing'; END IF;
  PERFORM public.indus_business('enquiry_update',jsonb_build_object('id',eid,'expected',r->'record'->>'updated_at','status','accepted','archived',false));
  f:=jsonb_build_object('id',gen_random_uuid(),'enquiry_id',eid,'customer_id',cid,'trip','Synthetic smoke trip '||test_ref,'departure','2031-01-10','return_date','2031-01-15','travellers',2,'currency','USD','total',8000,'status','confirmed','notes','Synthetic test');
  r:=public.indus_business('booking_save',f); bid:=(r->>'id')::uuid;
  r:=public.indus_business('booking_save',f||jsonb_build_object('id',gen_random_uuid())); second_id:=(r->>'id')::uuid;
  IF second_id IS DISTINCT FROM bid THEN RAISE EXCEPTION 'Duplicate conversion was not prevented'; END IF;
  pid:=gen_random_uuid();
  PERFORM public.indus_business('payment_add',jsonb_build_object('id',pid,'booking_id',bid,'amount',3000,'paid_on','2030-12-01','method','Test transfer'));
  r:=public.indus_business('booking',jsonb_build_object('id',bid));
  IF (r->'record'->>'paid')::numeric IS DISTINCT FROM 3000::numeric OR (r->'record'->>'balance')::numeric IS DISTINCT FROM 5000::numeric THEN RAISE EXCEPTION 'Incorrect payment calculation'; END IF;
  BEGIN
   PERFORM public.indus_business('payment_add',jsonb_build_object('id',gen_random_uuid(),'booking_id',bid,'amount',6000,'paid_on','2030-12-02','method','Test transfer'));
   RAISE EXCEPTION 'Overpayment was accepted';
  EXCEPTION WHEN raise_exception THEN IF SQLERRM<>'Invalid payment or amount exceeds balance' THEN RAISE; END IF; END;
  PERFORM public.indus_business('traveller_add',jsonb_build_object('id',gen_random_uuid(),'booking_id',bid,'name','Synthetic traveller'));
  r:=public.indus_business('booking',jsonb_build_object('id',bid));
  IF jsonb_array_length(r->'travellers')<>1 THEN RAISE EXCEPTION 'Traveller record missing'; END IF;
  r:=public.indus_business('calendar',jsonb_build_object('month','2031-01-01'));
  IF NOT EXISTS(SELECT 1 FROM jsonb_array_elements(r) x WHERE x->>'id'=bid::text) THEN RAISE EXCEPTION 'Confirmed trip missing from calendar'; END IF;
  r:=public.indus_business('customer',jsonb_build_object('id',cid));
  IF jsonb_array_length(r->'enquiries')<>3 OR jsonb_array_length(r->'bookings')<>1 THEN RAISE EXCEPTION 'Customer history missing'; END IF;
  PERFORM public.indus_business('payment_void',jsonb_build_object('id',pid,'reason','Synthetic correction'));
  r:=public.indus_business('booking',jsonb_build_object('id',bid));
  IF (r->'record'->>'paid')::numeric IS DISTINCT FROM 0::numeric OR (r->'record'->>'balance')::numeric IS DISTINCT FROM 8000::numeric THEN RAISE EXCEPTION 'Void calculation incorrect'; END IF;
  r:=public.indus_business('enquiry',jsonb_build_object('id',eid));
  PERFORM public.indus_business('enquiry_update',jsonb_build_object('id',eid,'expected',r->'record'->>'updated_at','status','closed','archived',true));
  r:=public.indus_business('list',jsonb_build_object('view','enquiries','status','archived','search',test_email));
  IF (r->>'total')::integer IS DISTINCT FROM 1 THEN RAISE EXCEPTION 'Archive filter incorrect'; END IF;
  BEGIN
   PERFORM public.indus_business_submit('invalid-token',f);
   RAISE EXCEPTION 'Invalid submission token accepted';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  PERFORM set_config('request.jwt.claim.sub','00000000-0000-4000-8000-000000000000',true);
  PERFORM set_config('request.jwt.claims','{"sub":"00000000-0000-4000-8000-000000000000","role":"authenticated"}',true);
  BEGIN
   PERFORM public.indus_business('summary','{}'::jsonb);
   RAISE EXCEPTION 'Non-admin accessed business data';
  EXCEPTION WHEN insufficient_privilege THEN NULL; END;
  -- Intentionally rollback this subtransaction, including all synthetic records.
  RAISE EXCEPTION 'INDUS_SMOKE_ROLLBACK_7A2F';
 EXCEPTION WHEN raise_exception THEN
  IF SQLERRM <> 'INDUS_SMOKE_ROLLBACK_7A2F' THEN RAISE; END IF;
  RAISE NOTICE 'Business smoke checks passed; all synthetic writes rolled back.';
 END;
END $$;
SELECT 'PASS: Database smoke checks completed; test records rolled back; no emails sent.' AS result;
