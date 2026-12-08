-- DS-001 migration 002, additive security hardening.
-- Parent / tutor / educator roles receive aggregate summaries only, NEVER migration receipts.
-- Applied to staging and main branches 2026-12-08.
BEGIN;
DROP POLICY IF EXISTS academy_progress_select ON public.academy_progress;
CREATE POLICY academy_progress_select ON public.academy_progress FOR SELECT TO authenticated
 USING (EXISTS (SELECT 1 FROM public.academy_access a WHERE a.learner_id=academy_progress.learner_id
 AND a.auth_user_id=(SELECT auth.user_id())::text AND a.role='learner'));
DROP POLICY IF EXISTS academy_receipts_select ON public.academy_migration_receipts;
CREATE POLICY academy_receipts_select ON public.academy_migration_receipts FOR SELECT TO authenticated
 USING (EXISTS (SELECT 1 FROM public.academy_access a WHERE a.learner_id=academy_migration_receipts.learner_id
 AND a.auth_user_id=(SELECT auth.user_id())::text AND a.role='learner'));
CREATE OR REPLACE FUNCTION public.academy_summary_v1(p_learner uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
DECLARE uid text; profile_label text; record_data jsonb; rev bigint; stamp timestamptz;
BEGIN
 uid:=auth.user_id();
 IF uid IS NULL OR NOT EXISTS(
  SELECT 1 FROM public.academy_access
  WHERE learner_id=p_learner AND auth_user_id=uid AND role IN ('learner','parent','tutor','educator','admin')
 ) THEN RAISE EXCEPTION 'Access denied' USING ERRCODE='42501'; END IF;
 SELECT label INTO profile_label FROM public.academy_learners WHERE id=p_learner AND archived_at IS NULL;
 IF profile_label IS NULL THEN RAISE EXCEPTION 'Learner unavailable' USING ERRCODE='22023'; END IF;
 SELECT data,revision,updated_at INTO record_data,rev,stamp FROM public.academy_progress WHERE learner_id=p_learner;
 IF record_data IS NULL THEN
  RETURN jsonb_build_object('learnerId',p_learner,'profile',profile_label,'revision',0,'completedKeys','[]'::jsonb,'writingAttempts',0,'textReports',0,'oralReports',0,'oralTopicsPractised',0,'vocabularyGoals','[]'::jsonb,'updatedAt',null);
 END IF;
 RETURN jsonb_build_object('learnerId',p_learner,'profile',profile_label,'revision',rev,'updatedAt',stamp,
 'completedKeys',(SELECT COALESCE(jsonb_agg(key),'[]'::jsonb) FROM jsonb_object_keys(COALESCE(record_data->'completed','{}'::jsonb)) t(key) WHERE key ~ '^[0-9]+:(g[123]|w1)$'),
 'writingAttempts',jsonb_array_length(CASE WHEN jsonb_typeof(record_data->'attempts')='array' THEN record_data->'attempts' ELSE '[]'::jsonb END),
 'textReports',jsonb_array_length(CASE WHEN jsonb_typeof(record_data->'reports')='array' THEN record_data->'reports' ELSE '[]'::jsonb END),
 'oralReports',jsonb_array_length(CASE WHEN jsonb_typeof(record_data->'oralReports')='array' THEN record_data->'oralReports' ELSE '[]'::jsonb END),
 'oralTopicsPractised',(SELECT COUNT(*) FROM jsonb_object_keys(CASE WHEN jsonb_typeof(record_data->'oralDone')='object' THEN record_data->'oralDone' ELSE '{}'::jsonb END)),
 'vocabularyGoals',CASE WHEN jsonb_typeof(record_data->'vocabGoals')='array' THEN record_data->'vocabGoals' ELSE '[]'::jsonb END
 );
END; $function$
;
REVOKE ALL ON FUNCTION public.academy_summary_v1(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.academy_summary_v1(uuid) TO authenticated;
COMMIT;
