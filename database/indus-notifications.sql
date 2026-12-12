BEGIN;
-- Existing Business Management migration is a prerequisite. No existing records are changed.
CREATE TABLE IF NOT EXISTS indus_private.notification_reads (
 admin_id uuid NOT NULL, kind text NOT NULL CHECK(kind IN ('contact','trip_plan','adventure','departure')),
 record_id text NOT NULL CHECK(length(record_id) BETWEEN 1 AND 120), revision text NOT NULL CHECK(length(revision)<=80),
 label text NOT NULL CHECK(length(label)<=160), read_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 PRIMARY KEY(admin_id,kind,record_id,revision)
);
CREATE TABLE IF NOT EXISTS indus_private.notification_observations (
 kind text PRIMARY KEY CHECK(kind IN ('seo','search','analytics','groq_test','backup_export')),
 count integer NOT NULL CHECK(count BETWEEN 0 AND 10000000), checked_at timestamptz NOT NULL DEFAULT clock_timestamp()
);
ALTER TABLE indus_private.notification_reads ENABLE ROW LEVEL SECURITY;
ALTER TABLE indus_private.notification_observations ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.notification_reads,indus_private.notification_observations FROM PUBLIC,anon,authenticated;
CREATE INDEX IF NOT EXISTS indus_notification_new_idx ON public.indus_enquiries(source,created_at DESC) WHERE archived_at IS NULL AND status='new';
CREATE INDEX IF NOT EXISTS indus_notification_failed_idx ON public.indus_enquiries(created_at DESC) WHERE archived_at IS NULL AND email_status='failed';
CREATE INDEX IF NOT EXISTS indus_notification_pending_booking_idx ON indus_private.business_bookings(created_at DESC) WHERE status='pending';
CREATE INDEX IF NOT EXISTS indus_notification_history_idx ON indus_private.notification_reads(admin_id,read_at DESC);
CREATE INDEX IF NOT EXISTS indus_notification_reply_latest_idx ON indus_private.business_email_events(enquiry_id,created_at DESC,id DESC) WHERE kind='reply';

-- A single admin-only read returns exact counts and bounded previews, without fetching the CRM.
CREATE OR REPLACE FUNCTION public.indus_notifications() RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE uid uuid:=auth.uid(); today date:=(now() AT TIME ZONE 'Asia/Karachi')::date;
BEGIN
 IF uid IS NULL OR NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 RETURN (WITH latest_reply AS (
 SELECT DISTINCT ON (e.enquiry_id) e.enquiry_id,e.status,e.updated_at FROM indus_private.business_email_events e WHERE e.kind='reply' ORDER BY e.enquiry_id,e.created_at DESC,e.id DESC
 ), candidates AS (
 SELECT e.source kind,e.id::text record_id,''::text revision,CASE e.source WHEN 'trip_plan' THEN 'New trip request' WHEN 'adventure' THEN 'New adventure enquiry' ELSE 'New contact message' END label,e.created_at happened,'red' severity FROM public.indus_enquiries e WHERE e.archived_at IS NULL AND e.status='new'
 UNION ALL SELECT 'booking',b.id::text,'','Booking awaiting confirmation',b.created_at,'amber' FROM indus_private.business_bookings b WHERE b.status='pending'
 UNION ALL SELECT 'departure',b.id::text,b.departure::text,'Upcoming departure: '||left(b.trip,100),(b.departure::timestamp AT TIME ZONE 'Asia/Karachi'),'amber' FROM indus_private.business_bookings b WHERE b.status='confirmed' AND b.departure BETWEEN today AND today+7
 UNION ALL SELECT 'review',d.content_key,'','Guest review awaiting approval',d.updated_at,'amber' FROM public.indus_drafts d WHERE d.kind='guest_review' AND coalesce(d.payload->>'stage',CASE WHEN EXISTS(SELECT 1 FROM public.indus_published p WHERE p.content_key=d.content_key) THEN 'Published' ELSE 'Draft' END)='Draft'
 UNION ALL SELECT 'email',e.id::text,'notification','Enquiry email delivery failed',e.updated_at,'red' FROM public.indus_enquiries e WHERE e.archived_at IS NULL AND e.email_status='failed'
 UNION ALL SELECT 'email',r.enquiry_id::text,'reply','Latest customer reply failed',r.updated_at,'red' FROM latest_reply r JOIN public.indus_enquiries e ON e.id=r.enquiry_id WHERE r.status='failed' AND e.archived_at IS NULL
 UNION ALL SELECT o.kind,o.kind,'',CASE o.kind WHEN 'seo' THEN 'Last completed SEO audit: '||o.count||' findings' WHEN 'search' THEN 'Search Console check failed' WHEN 'analytics' THEN 'Google Analytics check failed' WHEN 'groq_test' THEN 'Groq provider test failed' ELSE 'Backup export failed' END,o.checked_at,CASE WHEN o.kind='seo' THEN 'amber' ELSE 'red' END FROM indus_private.notification_observations o WHERE o.count>0
 ), active AS (
 SELECT c.* FROM candidates c WHERE NOT EXISTS(SELECT 1 FROM indus_private.notification_reads r WHERE r.admin_id=uid AND r.kind=c.kind AND r.record_id=c.record_id AND r.revision=c.revision)
 ), ranked AS (SELECT a.*,row_number() OVER(PARTITION BY kind ORDER BY CASE WHEN kind='departure' THEN happened END ASC,happened DESC,record_id,revision) rn FROM active a)
 SELECT jsonb_build_object('counts',coalesce((SELECT jsonb_object_agg(kind,n) FROM (SELECT kind,count(*) n FROM active GROUP BY kind) q),'{}'::jsonb),'items',coalesce((SELECT jsonb_agg(to_jsonb(r)-'rn' ORDER BY CASE r.severity WHEN 'red' THEN 0 ELSE 1 END,r.happened DESC,r.kind,r.record_id) FROM ranked r WHERE rn<=12),'[]'::jsonb),'history',coalesce((SELECT jsonb_agg(to_jsonb(h) ORDER BY read_at DESC) FROM (SELECT kind,record_id,revision,label,read_at FROM indus_private.notification_reads WHERE admin_id=uid ORDER BY read_at DESC LIMIT 50) h),'[]'::jsonb),'checked_at',now()));
END $$;

-- Opening a successfully loaded enquiry marks it read for this admin only. Reminders
-- are acknowledged explicitly and keyed by departure date so rescheduling re-alerts.
CREATE OR REPLACE FUNCTION public.indus_notification_read(p_kind text,p_id uuid,p_revision text DEFAULT '') RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE uid uuid:=auth.uid(); caption text; rev text; today date:=(now() AT TIME ZONE 'Asia/Karachi')::date;
BEGIN
 IF uid IS NULL OR NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_kind='enquiry' THEN
  SELECT source,CASE source WHEN 'trip_plan' THEN 'New trip request' WHEN 'adventure' THEN 'New adventure enquiry' ELSE 'New contact message' END INTO p_kind,caption FROM public.indus_enquiries WHERE id=p_id AND archived_at IS NULL AND status='new';
  rev:='';
 ELSIF p_kind='departure' THEN
  SELECT 'Upcoming departure: '||left(trip,100),departure::text INTO caption,rev FROM indus_private.business_bookings WHERE id=p_id AND status='confirmed' AND departure BETWEEN today AND today+7 AND departure::text=p_revision;
 ELSE RAISE EXCEPTION 'Invalid notification kind' USING ERRCODE='22023'; END IF;
 IF caption IS NULL THEN RETURN false; END IF;
 INSERT INTO indus_private.notification_reads(admin_id,kind,record_id,revision,label) VALUES(uid,p_kind,p_id::text,rev,caption) ON CONFLICT DO NOTHING;
 RETURN true;
END $$;

-- Actual completed scans and explicit integration tests record only counts/status,
-- never API credentials, response bodies, or customer information.
CREATE OR REPLACE FUNCTION public.indus_notification_observe(p_kind text,p_count integer) RETURNS boolean
LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_kind IS NULL OR p_kind NOT IN ('seo','search','analytics','groq_test','backup_export') OR p_count IS NULL OR p_count<0 OR p_count>10000000 OR (p_kind<>'seo' AND p_count>1) THEN RAISE EXCEPTION 'Invalid observation' USING ERRCODE='22023'; END IF;
 INSERT INTO indus_private.notification_observations(kind,count,checked_at) VALUES(p_kind,p_count,clock_timestamp()) ON CONFLICT(kind) DO UPDATE SET count=EXCLUDED.count,checked_at=EXCLUDED.checked_at;
 RETURN true;
END $$;

-- Existing Email History sidebar gets a real, paginated delivery-event view.
CREATE OR REPLACE FUNCTION public.indus_notification_email_history(p_page integer DEFAULT 0,p_failed boolean DEFAULT true) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF NOT indus_private.is_admin() THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_page IS NULL OR p_page<0 OR p_page>100000 OR p_failed IS NULL THEN RAISE EXCEPTION 'Invalid page' USING ERRCODE='22023'; END IF;
 RETURN (WITH rows AS (SELECT v.id,v.enquiry_id,v.kind,v.subject,v.status,v.created_at,v.updated_at FROM indus_private.business_email_events v WHERE NOT p_failed OR v.status='failed'), page AS (SELECT * FROM rows ORDER BY created_at DESC,id DESC LIMIT 50 OFFSET p_page*50) SELECT jsonb_build_object('total',(SELECT count(*) FROM rows),'rows',coalesce((SELECT jsonb_agg(to_jsonb(p) ORDER BY created_at DESC,id DESC) FROM page p),'[]'::jsonb)));
END $$;
-- Bounded enquiry-list highlighting, with the same per-admin unread semantics.
CREATE OR REPLACE FUNCTION public.indus_notification_unread(p_ids uuid[]) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
BEGIN
 IF NOT indus_private.is_admin() OR auth.uid() IS NULL THEN RAISE EXCEPTION 'Admin required' USING ERRCODE='42501'; END IF;
 IF p_ids IS NULL OR cardinality(p_ids)>50 THEN RAISE EXCEPTION 'Invalid record list' USING ERRCODE='22023'; END IF;
 RETURN coalesce((SELECT jsonb_agg(e.id) FROM public.indus_enquiries e WHERE e.id=ANY(p_ids) AND e.archived_at IS NULL AND e.status='new' AND NOT EXISTS(SELECT 1 FROM indus_private.notification_reads r WHERE r.admin_id=auth.uid() AND r.kind=e.source AND r.record_id=e.id::text AND r.revision='')),'[]'::jsonb);
END $$;
REVOKE ALL ON FUNCTION public.indus_notification_unread(uuid[]) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_notification_unread(uuid[]) TO authenticated;
REVOKE ALL ON FUNCTION public.indus_notifications(),public.indus_notification_read(text,uuid,text),public.indus_notification_observe(text,integer),public.indus_notification_email_history(integer,boolean) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_notifications(),public.indus_notification_read(text,uuid,text),public.indus_notification_observe(text,integer),public.indus_notification_email_history(integer,boolean) TO authenticated;
COMMIT;
