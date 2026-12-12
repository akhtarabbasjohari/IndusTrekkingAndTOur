BEGIN;
-- Run after indus-notifications.sql. Preserve existing history and business records.
ALTER TABLE indus_private.notification_reads DROP CONSTRAINT IF EXISTS notification_reads_kind_check;
ALTER TABLE indus_private.notification_reads ADD CONSTRAINT notification_reads_kind_check CHECK(kind IN ('contact','trip_plan','adventure','booking','departure','review','email','seo','search','analytics','groq_test','groq_error','groq_rate','backup_export'));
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
 UNION ALL SELECT 'email',e.id::text,'notification:'||extract(epoch FROM e.updated_at)::text,'Enquiry email delivery failed',e.updated_at,'red' FROM public.indus_enquiries e WHERE e.archived_at IS NULL AND e.email_status='failed'
 UNION ALL SELECT 'email',r.enquiry_id::text,'reply:'||extract(epoch FROM r.updated_at)::text,'Latest customer reply failed',r.updated_at,'red' FROM latest_reply r JOIN public.indus_enquiries e ON e.id=r.enquiry_id WHERE r.status='failed' AND e.archived_at IS NULL
 UNION ALL SELECT o.kind,o.kind,extract(epoch FROM o.checked_at)::text,CASE o.kind WHEN 'seo' THEN 'Last completed SEO audit: '||o.count||' findings' WHEN 'search' THEN 'Search Console check failed' WHEN 'analytics' THEN 'Google Analytics check failed' WHEN 'groq_test' THEN 'Groq provider test failed' ELSE 'Backup export failed' END,o.checked_at,CASE WHEN o.kind='seo' THEN 'amber' ELSE 'red' END FROM indus_private.notification_observations o WHERE o.count>0
 ) SELECT c.kind::text,c.record_id::text,c.revision::text,c.label::text,c.happened::timestamptz,c.severity::text FROM candidates c;
$$;
REVOKE ALL ON FUNCTION indus_private.notification_candidates() FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION public.indus_notifications() RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE uid uuid:=auth.uid(); today date:=(now() AT TIME ZONE 'Asia/Karachi')::date;
BEGIN
 IF uid IS NULL OR NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 RETURN (WITH candidates AS (SELECT * FROM indus_private.notification_candidates() ), active AS (
 SELECT c.* FROM candidates c WHERE NOT EXISTS(SELECT 1 FROM indus_private.notification_reads r WHERE r.admin_id=uid AND r.kind=c.kind AND r.record_id=c.record_id AND r.revision=c.revision)
 ), ranked AS (SELECT a.*,row_number() OVER(PARTITION BY kind ORDER BY CASE WHEN kind='departure' THEN happened END ASC,happened DESC,record_id,revision) rn FROM active a)
 SELECT jsonb_build_object('counts',coalesce((SELECT jsonb_object_agg(kind,n) FROM (SELECT kind,count(*) n FROM active GROUP BY kind) q),'{}'::jsonb),'items',coalesce((SELECT jsonb_agg(to_jsonb(r)-'rn' ORDER BY CASE r.severity WHEN 'red' THEN 0 ELSE 1 END,r.happened DESC,r.kind,r.record_id) FROM ranked r WHERE rn<=12),'[]'::jsonb),'history',coalesce((SELECT jsonb_agg(to_jsonb(h) ORDER BY read_at DESC) FROM (SELECT kind,record_id,revision,label,read_at FROM indus_private.notification_reads WHERE admin_id=uid ORDER BY read_at DESC LIMIT 50) h),'[]'::jsonb),'checked_at',now()));
END $$;


-- Read operations affect only the authenticated administrator's receipt history.
CREATE OR REPLACE FUNCTION public.indus_notification_ack(p_kind text,p_id text,p_revision text) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE uid uuid:=auth.uid(); caption text;
BEGIN
 IF uid IS NULL OR NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_kind IS NULL OR p_kind NOT IN ('contact','trip_plan','adventure','booking','departure','review','email','seo','search','analytics','groq_test','groq_error','groq_rate','backup_export') OR p_id IS NULL OR length(p_id) NOT BETWEEN 1 AND 120 OR p_revision IS NULL OR length(p_revision)>80 THEN RAISE EXCEPTION 'Invalid notification' USING ERRCODE='22023'; END IF;
 IF EXISTS(SELECT 1 FROM indus_private.notification_reads r WHERE r.admin_id=uid AND r.kind=p_kind AND r.record_id=p_id AND r.revision=p_revision) THEN RETURN true; END IF;
 IF p_kind IN ('groq_error','groq_rate') THEN
   -- These local SDK observations are checked against current metrics by the admin API.
   -- Even a direct RPC can only acknowledge the caller's own receipt, never alter metrics.
   IF p_id<>p_kind OR p_revision !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}T[0-9]{2}:[0-9]{2}:[0-9]{2}' THEN RETURN false; END IF;
   caption:=CASE p_kind WHEN 'groq_rate' THEN 'Groq rate limit active (last recorded)' ELSE 'Latest Groq request failed' END;
 ELSE
   SELECT c.label INTO caption FROM indus_private.notification_candidates() c WHERE c.kind=p_kind AND c.record_id=p_id AND c.revision=p_revision LIMIT 1;
 END IF;
 IF caption IS NULL THEN RETURN false; END IF;
 INSERT INTO indus_private.notification_reads(admin_id,kind,record_id,revision,label) VALUES(uid,p_kind,p_id,p_revision,left(caption,160)) ON CONFLICT DO NOTHING;
 RETURN true;
END $$;
CREATE OR REPLACE FUNCTION public.indus_notification_metric_read(p_kind text,p_revision text) RETURNS boolean
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF auth.uid() IS NULL OR NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_kind IS NULL OR p_kind NOT IN ('groq_error','groq_rate') OR p_revision IS NULL OR length(p_revision)>80 THEN RAISE EXCEPTION 'Invalid metric' USING ERRCODE='22023'; END IF;
 RETURN EXISTS(SELECT 1 FROM indus_private.notification_reads r WHERE r.admin_id=auth.uid() AND r.kind=p_kind AND r.record_id=p_kind AND r.revision=p_revision);
END $$;
REVOKE ALL ON FUNCTION public.indus_notification_ack(text,text,text),public.indus_notification_metric_read(text,text) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_notification_ack(text,text,text),public.indus_notification_metric_read(text,text) TO authenticated;
COMMIT;
