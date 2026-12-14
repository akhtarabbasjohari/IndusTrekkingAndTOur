BEGIN;
-- Apply only after the acceptance services migration. No changes to existing rows.
CREATE TABLE IF NOT EXISTS indus_private.guest_review_photos(
 id uuid PRIMARY KEY,
 content_key text NOT NULL UNIQUE,
 webp bytea NOT NULL CHECK(octet_length(webp) BETWEEN 16 AND 98304),
 created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE indus_private.guest_review_photos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.guest_review_photos FROM PUBLIC,anon,authenticated;
-- Submitted images belong to one review; only admins or an approved public snapshot can read them.
CREATE OR REPLACE FUNCTION public.indus_guest_review_photo_read(p_id uuid) RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT replace(encode(g.webp,'base64'),chr(10),'') FROM indus_private.guest_review_photos g
 WHERE g.id=p_id AND (indus_private.is_admin() OR EXISTS(
  SELECT 1 FROM public.indus_published p WHERE p.content_key=g.content_key
  AND p.kind='guest_review' AND p.payload->>'_workspace_bucket'='Guest Reviews'
  AND p.payload->'visible'='true'::jsonb AND (p.payload->'home'='true'::jsonb OR p.payload->'guest'='true'::jsonb)
  AND p.payload->>'image'='/api/guest-review-photo?id='||g.id::text
 ));
$$;
REVOKE ALL ON FUNCTION public.indus_guest_review_photo_read(uuid) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_guest_review_photo_read(uuid) TO anon,authenticated;
-- Validate the uploaded file, not merely the existence of a nonempty string.
CREATE OR REPLACE FUNCTION indus_private.guest_review_photo_valid(p_key text,p_image text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT CASE
 WHEN p_image ~ '^/api/guest-review-photo[?]id=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' THEN EXISTS(
  SELECT 1 FROM indus_private.guest_review_photos g WHERE g.content_key=p_key AND g.id::text=split_part(p_image,'=',2))
 WHEN p_image ~ '^/api/media[?]path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}[.]webp$' THEN EXISTS(
  SELECT 1 FROM public.indus_media m JOIN storage.objects o ON o.bucket_id='indus-media' AND o.name=m.object_path
  WHERE m.object_path=split_part(p_image,'=',2) AND NOT m.deletion_pending AND m.mime_type='image/webp')
 ELSE false END;
$$;
REVOKE ALL ON FUNCTION indus_private.guest_review_photo_valid(text,text) FROM PUBLIC,anon,authenticated;
-- New drafts and visible publications require a real photo. Existing legacy reviews may still be hidden/deleted.
CREATE OR REPLACE FUNCTION indus_private.require_guest_review_photo() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
BEGIN
 IF NEW.kind<>'guest_review' AND NEW.payload->>'_workspace_bucket' IS DISTINCT FROM 'Guest Reviews' THEN RETURN NEW; END IF;
 IF TG_TABLE_NAME='indus_published' AND NEW.payload->'visible'='false'::jsonb THEN RETURN NEW; END IF;
 IF indus_private.guest_review_photo_valid(NEW.content_key,NEW.payload->>'image') THEN RETURN NEW; END IF;
 -- INSERT ... ON CONFLICT runs the INSERT trigger before the UPDATE trigger.
 IF TG_TABLE_NAME='indus_drafts' AND NEW.payload->'visible'='false'::jsonb AND
    (TG_OP='UPDATE' OR EXISTS(SELECT 1 FROM public.indus_drafts d WHERE d.content_key=NEW.content_key AND d.kind='guest_review')) THEN RETURN NEW; END IF;
 RAISE EXCEPTION 'A valid uploaded guest profile photo is required' USING ERRCODE='23514';
END $$;
REVOKE ALL ON FUNCTION indus_private.require_guest_review_photo() FROM PUBLIC,anon,authenticated;
DROP TRIGGER IF EXISTS indus_require_review_photo ON public.indus_drafts;
CREATE TRIGGER indus_require_review_photo BEFORE INSERT OR UPDATE ON public.indus_drafts FOR EACH ROW EXECUTE FUNCTION indus_private.require_guest_review_photo();
DROP TRIGGER IF EXISTS indus_require_review_photo ON public.indus_published;
CREATE TRIGGER indus_require_review_photo BEFORE INSERT OR UPDATE ON public.indus_published FOR EACH ROW EXECUTE FUNCTION indus_private.require_guest_review_photo();
CREATE OR REPLACE FUNCTION public.indus_guest_review_submit(p_token text,p_review jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE h text; n integer; w timestamptz:=date_trunc('hour',now()); fp text; k text; payload jsonb; nm text; co text; msg text; trip text; stars integer; photo_id uuid; photo_bytes bytea;
BEGIN
 SELECT token_hash INTO h FROM indus_private.email_configuration WHERE id;
 IF p_token IS NULL OR length(p_token)<>64 OR h IS NULL OR h<>encode(sha256(convert_to(p_token,'UTF8')),'hex') THEN RAISE EXCEPTION 'Denied' USING ERRCODE='42501'; END IF;
 IF jsonb_typeof(p_review) IS DISTINCT FROM 'object' OR octet_length(p_review::text)>145000 OR p_review->'consent' IS DISTINCT FROM 'true'::jsonb THEN RAISE EXCEPTION 'Invalid review'; END IF;
 nm:=btrim(p_review->>'name'); co:=btrim(p_review->>'country'); msg:=btrim(p_review->>'description'); trip:=btrim(coalesce(p_review->>'adventure',''));
 IF jsonb_typeof(p_review->'name') IS DISTINCT FROM 'string' OR jsonb_typeof(p_review->'country') IS DISTINCT FROM 'string' OR jsonb_typeof(p_review->'description') IS DISTINCT FROM 'string' OR length(nm) NOT BETWEEN 2 AND 120 OR length(co) NOT BETWEEN 2 AND 100 OR length(msg) NOT BETWEEN 20 AND 2000 OR length(trip)>160 OR (nm||co||trip) ~ '[[:cntrl:]]' OR jsonb_typeof(p_review->'rating') IS DISTINCT FROM 'number' OR p_review->>'rating' !~ '^[1-5]$' THEN RAISE EXCEPTION 'Invalid review fields'; END IF;
 stars:=(p_review->>'rating')::integer;
 IF jsonb_typeof(p_review->'photo') IS DISTINCT FROM 'string' OR length(p_review->>'photo') NOT BETWEEN 24 AND 131072 OR p_review->>'photo' !~ '^[A-Za-z0-9+/]+={0,2}$' THEN RAISE EXCEPTION 'Profile photo required'; END IF;
 photo_bytes:=decode(p_review->>'photo','base64');
 IF octet_length(photo_bytes) NOT BETWEEN 16 AND 98304 THEN RAISE EXCEPTION 'Invalid profile photo'; END IF;
 IF substring(photo_bytes from 1 for 4)<>decode('52494646','hex') OR substring(photo_bytes from 9 for 4)<>decode('57454250','hex') OR (get_byte(photo_bytes,4)::bigint+get_byte(photo_bytes,5)::bigint*256+get_byte(photo_bytes,6)::bigint*65536+get_byte(photo_bytes,7)::bigint*16777216+8)<>octet_length(photo_bytes) THEN RAISE EXCEPTION 'Invalid WebP profile photo'; END IF;
 payload:=jsonb_build_object('_workspace_bucket','Guest Reviews','title',nm,'country',co,'description',msg,'adventure',trip,'rating',stars::text,'visible',false,'home',false,'guest',true,'date',to_char(current_date,'YYYY-MM-DD'));
 fp:=encode(sha256(convert_to(payload::text,'UTF8')),'hex');
 PERFORM pg_advisory_xact_lock(870021);
 DELETE FROM indus_private.guest_review_receipts WHERE created_at<now()-interval '7 days';
 IF EXISTS(SELECT 1 FROM indus_private.guest_review_receipts WHERE fingerprint=fp) THEN RETURN jsonb_build_object('duplicate',true); END IF;
 SELECT used INTO n FROM indus_private.guest_review_quota WHERE window_start=w;
 IF coalesce(n,0)>=20 THEN RETURN jsonb_build_object('limited',true); END IF;
 DELETE FROM indus_private.guest_review_quota WHERE window_start<w-interval '24 hours';
 INSERT INTO indus_private.guest_review_quota AS q VALUES(w,1) ON CONFLICT(window_start) DO UPDATE SET used=q.used+1;
 k:='cms/'||gen_random_uuid()::text;
 photo_id:=gen_random_uuid();
 INSERT INTO indus_private.guest_review_photos(id,content_key,webp) VALUES(photo_id,k,photo_bytes);
 payload:=payload||jsonb_build_object('image','/api/guest-review-photo?id='||photo_id::text);
 INSERT INTO public.indus_drafts(content_key,kind,title,payload) VALUES(k,'guest_review',nm,payload);
 INSERT INTO indus_private.guest_review_receipts(fingerprint) VALUES(fp);
 RETURN jsonb_build_object('accepted',true);
END $$;
REVOKE ALL ON FUNCTION public.indus_guest_review_submit(text,jsonb) FROM PUBLIC,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.indus_guest_review_submit(text,jsonb) TO anon,authenticated;

DO $$ BEGIN
 IF indus_private.guest_review_photo_valid('cms/not-a-record',NULL) OR indus_private.guest_review_photo_valid('cms/not-a-record','https://example.invalid/avatar.jpg') THEN RAISE EXCEPTION 'Invalid photo guard'; END IF;
END $$;
COMMIT;
SELECT 'GUEST_REVIEW_REQUIRED_PHOTO_APPLIED' AS result;
