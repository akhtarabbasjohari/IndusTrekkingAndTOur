BEGIN;
CREATE TABLE IF NOT EXISTS indus_private.business_followups (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 customer_id uuid NOT NULL REFERENCES indus_private.business_customers(id) ON DELETE RESTRICT,
 due_at timestamptz NOT NULL,
 note text NOT NULL CHECK (length(btrim(note)) BETWEEN 1 AND 2000),
 priority text NOT NULL CHECK (priority IN ('normal','high')),
 completed_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 updated_at timestamptz NOT NULL DEFAULT clock_timestamp(),
 created_by uuid NOT NULL
);
ALTER TABLE indus_private.business_followups ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON indus_private.business_followups FROM PUBLIC, anon, authenticated;
CREATE INDEX IF NOT EXISTS business_followups_customer_idx ON indus_private.business_followups(customer_id,due_at,id);
CREATE OR REPLACE FUNCTION public.indus_business_followups(p_action text,p_data jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=pg_catalog,indus_private AS $$
DECLARE cid uuid; rid uuid; f indus_private.business_followups%ROWTYPE; n text; due timestamptz; pr text;
BEGIN
 IF NOT coalesce(indus_private.is_admin(),false) THEN RAISE EXCEPTION 'Admin access required' USING ERRCODE='42501'; END IF;
 cid:=(p_data->>'customer_id')::uuid;
 IF cid IS NULL OR NOT EXISTS(SELECT 1 FROM indus_private.business_customers WHERE id=cid) THEN RAISE EXCEPTION 'Customer not found' USING ERRCODE='P0002'; END IF;
 IF p_action='followup_list' THEN
 RETURN coalesce((SELECT jsonb_agg(to_jsonb(x) ORDER BY x.completed_at NULLS FIRST,x.due_at,x.id) FROM (SELECT * FROM indus_private.business_followups WHERE customer_id=cid ORDER BY completed_at NULLS FIRST,due_at,id LIMIT 100 OFFSET greatest(0,least(100000,coalesce((p_data->>'offset')::int,0)))) x),'[]'::jsonb);
 END IF;
 rid:=(p_data->>'id')::uuid;
 IF rid IS NULL THEN RAISE EXCEPTION 'Missing ID' USING ERRCODE='22023'; END IF;
 IF p_action='followup_create' THEN
 n:=btrim(p_data->>'note'); due:=(p_data->>'due_at')::timestamptz; pr:=p_data->>'priority';
 INSERT INTO indus_private.business_followups(id,customer_id,due_at,note,priority,created_by) VALUES(rid,cid,due,n,pr,auth.uid()) ON CONFLICT(id) DO NOTHING;
 SELECT * INTO STRICT f FROM indus_private.business_followups WHERE id=rid AND customer_id=cid;
 IF f.note IS DISTINCT FROM n OR f.due_at IS DISTINCT FROM due OR f.priority IS DISTINCT FROM pr THEN RAISE EXCEPTION 'Operation conflict' USING ERRCODE='40001'; END IF;
 ELSIF p_action IN ('followup_complete','followup_reschedule') THEN
 SELECT * INTO STRICT f FROM indus_private.business_followups WHERE id=rid AND customer_id=cid FOR UPDATE;
 IF f.updated_at IS DISTINCT FROM (p_data->>'expected')::timestamptz OR f.completed_at IS NOT NULL THEN RAISE EXCEPTION 'Record changed' USING ERRCODE='40001'; END IF;
 IF p_action='followup_complete' THEN UPDATE indus_private.business_followups SET completed_at=clock_timestamp(),updated_at=clock_timestamp() WHERE id=rid;
 ELSE UPDATE indus_private.business_followups SET due_at=(p_data->>'due_at')::timestamptz,updated_at=clock_timestamp() WHERE id=rid; END IF;
 ELSE RAISE EXCEPTION 'Invalid action' USING ERRCODE='22023'; END IF;
 RETURN jsonb_build_object('id',rid);
END $$;
REVOKE ALL ON FUNCTION public.indus_business_followups(text,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.indus_business_followups(text,jsonb) TO authenticated;
COMMIT;
