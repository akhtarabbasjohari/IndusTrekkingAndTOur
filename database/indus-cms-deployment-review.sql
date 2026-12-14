-- READ ONLY. Run in the actual Supabase SQL editor; does not alter data or policy.
-- Review function definitions before sharing any result; redact literal credentials if present.
BEGIN TRANSACTION READ ONLY;
SELECT n.nspname AS schema_name,p.proname AS function_name,
       pg_get_function_identity_arguments(p.oid) AS arguments,
       p.prosecdef AS security_definer,
       has_function_privilege('anon',p.oid,'EXECUTE') AS anon_execute,
       has_function_privilege('authenticated',p.oid,'EXECUTE') AS authenticated_execute,
       pg_get_functiondef(p.oid) AS definition
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace
WHERE (n.nspname='public' AND p.proname IN ('indus_workspace_read','indus_workspace_write','indus_media_begin_delete','indus_media_finish_delete','indus_check_admin','indus_newsletter_request','indus_newsletter_choice','indus_campaign_admin','indus_campaign_worker'))
   OR (n.nspname='indus_private' AND p.proname='is_admin')
ORDER BY n.nspname,p.proname,arguments;
SELECT n.nspname AS schema_name,c.relname AS relation_name,c.relkind,c.relrowsecurity AS rls_enabled,c.relforcerowsecurity AS rls_forced
FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
WHERE (n.nspname='public' AND c.relname IN ('indus_published','indus_drafts','indus_media')) OR (n.nspname='storage' AND c.relname='objects')
ORDER BY n.nspname,c.relname;
SELECT schemaname,tablename,policyname,permissive,roles,cmd,qual,with_check
FROM pg_policies
WHERE (schemaname='public' AND tablename IN ('indus_published','indus_drafts','indus_media')) OR (schemaname='storage' AND tablename='objects')
ORDER BY schemaname,tablename,policyname;
SELECT id,public FROM storage.buckets WHERE id='indus-media';
ROLLBACK;
