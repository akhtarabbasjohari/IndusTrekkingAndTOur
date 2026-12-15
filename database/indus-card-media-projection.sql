-- Card-only media. No row updates, no new tables, no RLS/grant changes.
BEGIN;
DO $migration$
DECLARE
 f regprocedure:=to_regprocedure('public.indus_workspace_write(jsonb)');
 h regprocedure:=to_regprocedure('indus_private.cms_media_reference_v1(jsonb,text,integer)');
 original text; modified text; helper text; pos integer;
 anchor constant text:='-- INDUS_COMMERCIAL_PROJECTION_V1';
 media_anchor constant text:='''backgroundImage'',''gallery''';
 snippet constant text:=$snippet$
    -- INDUS_CARD_MEDIA_V1
    IF ty='adventure' AND b='Adventures/All Adventures' THEN
      IF p ? 'cardImageMode' AND (jsonb_typeof(p->'cardImageMode') IS DISTINCT FROM 'string' OR p->>'cardImageMode' NOT IN ('shared','separate')) THEN
        RAISE EXCEPTION 'Invalid card image mode';
      END IF;
      IF EXISTS (SELECT 1 FROM jsonb_each(p) AS item(key,value)
        WHERE key IN ('sharedCardImage','adventureCardImage','destinationCardImage')
        AND (jsonb_typeof(value) IS DISTINCT FROM 'string' OR length(value #>> '{}')>500 OR
          ((value #>> '{}')<>'' AND NOT ((value #>> '{}') ~ '^/api/media[?]path=[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}[.]webp$' OR
          ((value #>> '{}') ~* '^/(images|indus-optimized)/[a-zA-Z0-9_./-]+[.](jpg|jpeg|png|webp|avif)$' AND strpos(value #>> '{}','..')=0))))) THEN
        RAISE EXCEPTION 'Invalid card photo reference';
      END IF;
      IF p ? 'cardImageMode' THEN
        public_payload:=public_payload || jsonb_build_object('cardImageMode',p->'cardImageMode');
        public_payload:=public_payload || (SELECT COALESCE(jsonb_object_agg(key,value),'{}'::jsonb) FROM jsonb_each(p)
          WHERE (key='sharedCardImage' OR (p->>'cardImageMode'='separate' AND key IN ('adventureCardImage','destinationCardImage'))) AND jsonb_typeof(value)='string' AND value #>> '{}' <> '');
      END IF;
    END IF;
$snippet$;
BEGIN
 IF f IS NULL OR h IS NULL THEN RAISE EXCEPTION 'Expected publishing or private media helper missing'; END IF;
 SELECT pg_get_functiondef(f),pg_get_functiondef(h) INTO original,helper;
 IF strpos(original,'indus_private.is_admin')=0 OR strpos(original,'indus_published')=0 OR strpos(original,'photo_ref')=0 OR strpos(original,'INDUS_COMMERCIAL_PROJECTION_V1')=0 THEN RAISE EXCEPTION 'Unexpected publication contract'; END IF;
 IF strpos(original,'INDUS_CARD_MEDIA_V1')=0 THEN
   pos:=strpos(original,anchor);
   IF pos=0 OR strpos(substr(original,pos+length(anchor)),anchor)>0 THEN RAISE EXCEPTION 'Publication anchor missing or ambiguous'; END IF;
   modified:=substr(original,1,pos-1)||snippet||E'\n    '||substr(original,pos);
   EXECUTE modified;
 END IF;
 IF strpos(helper,'''sharedCardImage''')=0 THEN
   IF strpos(helper,media_anchor)=0 OR strpos(substr(helper,strpos(helper,media_anchor)+length(media_anchor)),media_anchor)>0 THEN RAISE EXCEPTION 'Media helper anchor missing or ambiguous'; END IF;
   EXECUTE replace(helper,media_anchor,'''backgroundImage'',''sharedCardImage'',''adventureCardImage'',''destinationCardImage'',''gallery''');
 END IF;
 IF strpos(pg_get_functiondef(f),'INDUS_CARD_MEDIA_V1')=0 OR strpos(pg_get_functiondef(h),'''destinationCardImage''')=0 THEN RAISE EXCEPTION 'Migration verification failed'; END IF;
 IF NOT indus_private.cms_media_reference_v1('{"sharedCardImage":"/api/media?path=12345678-1234-1234-1234-123456789abc.webp"}'::jsonb,'/api/media?path=12345678-1234-1234-1234-123456789abc.webp',0)
 OR NOT indus_private.cms_media_reference_v1('{"adventureCardImage":"/api/media?path=12345678-1234-1234-1234-123456789abc.webp"}'::jsonb,'/api/media?path=12345678-1234-1234-1234-123456789abc.webp',0)
 OR NOT indus_private.cms_media_reference_v1('{"destinationCardImage":"/api/media?path=12345678-1234-1234-1234-123456789abc.webp"}'::jsonb,'/api/media?path=12345678-1234-1234-1234-123456789abc.webp',0)
 OR indus_private.cms_media_reference_v1('{"visible":false,"sharedCardImage":"/api/media?path=12345678-1234-1234-1234-123456789abc.webp"}'::jsonb,'/api/media?path=12345678-1234-1234-1234-123456789abc.webp',0) THEN RAISE EXCEPTION 'Media visibility fixture failed'; END IF;
END $migration$;
SELECT 'INDUS_CARD_MEDIA_V1' AS migration, true AS installed,
 (SELECT payload->'allowSiteCrawling' FROM public.indus_published WHERE content_key='seo/page/') AS published_crawling,
 (SELECT payload->'allowSiteCrawling' FROM public.indus_drafts WHERE content_key='seo/page/') AS draft_crawling;
COMMIT;
