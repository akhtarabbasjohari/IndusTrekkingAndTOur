-- Read-only verification after the migration. No private token or password is returned.
SELECT table_schema,table_name FROM information_schema.tables
WHERE (table_schema='indus_private' AND table_name LIKE 'business\_%' ESCAPE '\')
   OR (table_schema='public' AND table_name='indus_enquiries')
ORDER BY table_schema,table_name;
SELECT n.nspname AS schema,c.relname AS table_name,c.relrowsecurity AS rls_enabled,
 has_table_privilege('anon',c.oid,'SELECT') AS anon_can_read,
 has_table_privilege('authenticated',c.oid,'SELECT') AS authenticated_can_read_directly
FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
WHERE c.relkind='r' AND ((n.nspname='indus_private' AND c.relname LIKE 'business\_%' ESCAPE '\') OR (n.nspname='public' AND c.relname='indus_enquiries')) ORDER BY 1,2;
SELECT has_function_privilege('anon','public.indus_business(text,jsonb)','EXECUTE') AS anon_can_call_admin,
 has_function_privilege('authenticated','public.indus_business(text,jsonb)','EXECUTE') AS authenticated_can_call_admin_rpc,
 has_function_privilege('anon','public.indus_business_submit(text,jsonb)','EXECUTE') AS token_protected_submission_rpc_available;
SELECT settings->'recipients' AS receiving_addresses,settings->>'contact' AS contact_enabled,
 settings->>'trip_plan' AS trip_plan_enabled,settings->>'adventure' AS adventure_enabled,
 provider_cipher IS NOT NULL AND provider_cipher<>'' AS encrypted_sending_provider_configured
FROM indus_private.email_configuration WHERE id;
SELECT source,count(*) AS total,count(customer_id) AS linked_to_customer FROM public.indus_enquiries GROUP BY source ORDER BY source;
SELECT count(*) AS legacy_business_drafts FROM public.indus_drafts WHERE payload->>'_workspace_bucket' LIKE 'Bookings/%' OR payload->>'_workspace_bucket' LIKE 'Customers/%';
