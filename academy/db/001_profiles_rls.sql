-- DS-001 Phase 2 - additive schema; never drops historical learner data.
-- Requires Managed Better Auth and Neon Data API provisioned on the database.
-- Do not run until backed up. Existing production migration verified initially empty.
BEGIN;
CREATE TABLE IF NOT EXISTS public.academy_learners(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 label text NOT NULL CHECK(char_length(label) BETWEEN 1 AND 120),
 owner_auth_id text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 archived_at timestamptz);
CREATE TABLE IF NOT EXISTS public.academy_access(
 learner_id uuid NOT NULL REFERENCES public.academy_learners(id) ON DELETE RESTRICT,
 auth_user_id text NOT NULL,
 role text NOT NULL CHECK(role IN('learner','parent','tutor','educator','admin')),
 granted_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(learner_id,auth_user_id));
CREATE TABLE IF NOT EXISTS public.academy_progress(
 learner_id uuid PRIMARY KEY REFERENCES public.academy_learners(id) ON DELETE RESTRICT,
 revision bigint NOT NULL DEFAULT 1 CHECK(revision>0),
 data jsonb NOT NULL DEFAULT '{}'::jsonb CHECK(jsonb_typeof(data)='object'),
 updated_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS public.academy_migration_receipts(
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 learner_id uuid NOT NULL REFERENCES public.academy_learners(id) ON DELETE RESTRICT,
 device_hash text NOT NULL CHECK(char_length(device_hash) BETWEEN 16 AND 128),
 source_hash text NOT NULL CHECK(char_length(source_hash)=64),
 backup jsonb NOT NULL CHECK(jsonb_typeof(backup)='object'),
 applied boolean NOT NULL DEFAULT false,
 received_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(learner_id,source_hash));
CREATE INDEX IF NOT EXISTS academy_access_user_idx ON public.academy_access(auth_user_id);
CREATE INDEX IF NOT EXISTS academy_migration_learner_date_idx ON public.academy_migration_receipts(learner_id,received_at DESC);
CREATE OR REPLACE FUNCTION public.academy_ensure_owner_access()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$ BEGIN
 INSERT INTO public.academy_access(learner_id,auth_user_id,role) VALUES(NEW.id,NEW.owner_auth_id,'learner')
 ON CONFLICT(learner_id,auth_user_id) DO NOTHING;
 RETURN NEW;
 END; $function$
;

CREATE OR REPLACE FUNCTION public.academy_import_v2(p_learner uuid, p_snapshot jsonb, p_device text DEFAULT 'device'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
 DECLARE uid text; r bigint; hashed text;
 BEGIN
 uid:=auth.user_id();
 IF uid IS NULL OR NOT EXISTS(SELECT 1 FROM public.academy_access WHERE learner_id=p_learner AND auth_user_id=uid AND role='learner') THEN
  RAISE EXCEPTION 'Access denied' USING ERRCODE='42501';
 END IF;
 IF p_snapshot IS NULL OR jsonb_typeof(p_snapshot)<>'object' OR pg_column_size(p_snapshot)>800000 THEN
  RAISE EXCEPTION 'Invalid or oversized progress' USING ERRCODE='22023';
 END IF;
 hashed:=encode(sha256(convert_to(p_snapshot::text,'UTF8')),'hex');
 INSERT INTO public.academy_migration_receipts(learner_id,device_hash,source_hash,backup,applied)
 VALUES(p_learner,md5(left(p_device,200)),hashed,p_snapshot,false)
 ON CONFLICT(learner_id,source_hash) DO NOTHING;
 SELECT revision INTO r FROM public.academy_progress WHERE learner_id=p_learner FOR UPDATE;
 IF r IS NOT NULL THEN
  RETURN jsonb_build_object('applied',false,'conflict',true,'revision',r,'backedUp',true,
   'message','Existing cloud progress retained. Second-device upload archived for manual reconciliation.');
 END IF;
 INSERT INTO public.academy_progress(learner_id,revision,data) VALUES(p_learner,1,p_snapshot);
 UPDATE public.academy_migration_receipts SET applied=true WHERE learner_id=p_learner AND source_hash=hashed;
 RETURN jsonb_build_object('applied',true,'conflict',false,'revision',1,'backedUp',true);
 END; $function$
;

CREATE OR REPLACE FUNCTION public.academy_update_v2(p_learner uuid, p_revision bigint, p_snapshot jsonb, p_device text DEFAULT 'device'::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
 DECLARE uid text; old_state jsonb; old_rev bigint; hashed text;
 BEGIN
 uid:=auth.user_id();
 IF uid IS NULL OR NOT EXISTS(SELECT 1 FROM public.academy_access WHERE learner_id=p_learner AND auth_user_id=uid AND role='learner') THEN
  RAISE EXCEPTION 'Access denied' USING ERRCODE='42501';
 END IF;
 IF p_snapshot IS NULL OR jsonb_typeof(p_snapshot)<>'object' OR pg_column_size(p_snapshot)>800000 THEN
  RAISE EXCEPTION 'Invalid or oversized progress' USING ERRCODE='22023';
 END IF;
 SELECT revision,data INTO old_rev,old_state FROM public.academy_progress WHERE learner_id=p_learner FOR UPDATE;
 IF old_rev IS NULL THEN RETURN jsonb_build_object('applied',false,'missing',true); END IF;
 IF old_rev<>p_revision THEN RETURN jsonb_build_object('applied',false,'conflict',true,'revision',old_rev); END IF;
 hashed:=encode(sha256(convert_to(old_state::text,'UTF8')),'hex');
 INSERT INTO public.academy_migration_receipts(learner_id,device_hash,source_hash,backup,applied)
 VALUES(p_learner,md5('revision:'||old_rev::text||':'||left(p_device,200)),hashed,old_state,true)
 ON CONFLICT(learner_id,source_hash) DO NOTHING;
 UPDATE public.academy_progress SET data=p_snapshot,revision=old_rev+1,updated_at=now() WHERE learner_id=p_learner;
 RETURN jsonb_build_object('applied',true,'conflict',false,'revision',old_rev+1,'previousBackedUp',true);
 END; $function$
;
DO $ds$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM pg_trigger WHERE tgname='academy_owner_access_trigger') THEN
  CREATE TRIGGER academy_owner_access_trigger AFTER INSERT ON public.academy_learners
   FOR EACH ROW EXECUTE FUNCTION public.academy_ensure_owner_access();
 END IF;
END $ds$;
ALTER TABLE public.academy_learners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academy_access ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academy_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academy_migration_receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academy_learners FORCE ROW LEVEL SECURITY;
ALTER TABLE public.academy_access NO FORCE ROW LEVEL SECURITY;
ALTER TABLE public.academy_progress NO FORCE ROW LEVEL SECURITY;
ALTER TABLE public.academy_migration_receipts NO FORCE ROW LEVEL SECURITY;
DO $ds$ BEGIN
 IF NOT EXISTS(SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_learners' AND policyname='academy_learners_select') THEN
  CREATE POLICY academy_learners_select ON public.academy_learners FOR SELECT TO authenticated
   USING(EXISTS(SELECT 1 FROM public.academy_access a WHERE a.learner_id=id AND a.auth_user_id=(SELECT auth.user_id())::text));
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_learners' AND policyname='academy_learners_insert') THEN
  CREATE POLICY academy_learners_insert ON public.academy_learners FOR INSERT TO authenticated
   WITH CHECK(owner_auth_id=(SELECT auth.user_id())::text);
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_access' AND policyname='academy_access_select') THEN
  CREATE POLICY academy_access_select ON public.academy_access FOR SELECT TO authenticated USING(auth_user_id=(SELECT auth.user_id())::text);
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_progress' AND policyname='academy_progress_select') THEN
  CREATE POLICY academy_progress_select ON public.academy_progress FOR SELECT TO authenticated
   USING(EXISTS(SELECT 1 FROM public.academy_access a WHERE a.learner_id=academy_progress.learner_id AND a.auth_user_id=(SELECT auth.user_id())::text));
 END IF;
 IF NOT EXISTS(SELECT 1 FROM pg_policies WHERE schemaname='public' AND tablename='academy_migration_receipts' AND policyname='academy_receipts_select') THEN
  CREATE POLICY academy_receipts_select ON public.academy_migration_receipts FOR SELECT TO authenticated
   USING(EXISTS(SELECT 1 FROM public.academy_access a WHERE a.learner_id=academy_migration_receipts.learner_id AND a.auth_user_id=(SELECT auth.user_id())::text));
 END IF;
END $ds$;
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT,INSERT ON public.academy_learners TO authenticated;
GRANT SELECT ON public.academy_access,public.academy_progress,public.academy_migration_receipts TO authenticated;
REVOKE INSERT,UPDATE,DELETE ON public.academy_access,public.academy_progress,public.academy_migration_receipts FROM authenticated;
REVOKE ALL ON FUNCTION public.academy_import_v2(uuid,jsonb,text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.academy_update_v2(uuid,bigint,jsonb,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.academy_import_v2(uuid,jsonb,text) TO authenticated;
GRANT EXECUTE ON FUNCTION public.academy_update_v2(uuid,bigint,jsonb,text) TO authenticated;
COMMIT;
