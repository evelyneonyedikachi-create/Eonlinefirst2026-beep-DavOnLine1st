-- DS-001 migration 003 — invite-only profile enrolment.
-- Only operator-entered auth IDs may create learner profiles.
-- No public learner signup, no grant of read access to the enrolment allowlist.
BEGIN;
CREATE TABLE IF NOT EXISTS public.academy_enrollment_allowlist (
 auth_user_id text PRIMARY KEY,
 can_create_learner boolean NOT NULL DEFAULT false,
 granted_at timestamptz NOT NULL DEFAULT now(),
 granted_by text NOT NULL DEFAULT 'operator'
);
REVOKE ALL ON public.academy_enrollment_allowlist FROM PUBLIC;
REVOKE ALL ON public.academy_enrollment_allowlist FROM authenticated;
CREATE OR REPLACE FUNCTION public.academy_can_create_learner()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$ SELECT EXISTS (
 SELECT 1 FROM public.academy_enrollment_allowlist e
 WHERE e.auth_user_id=auth.user_id() AND e.can_create_learner=true
 ) $function$
;
REVOKE ALL ON FUNCTION public.academy_can_create_learner() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.academy_can_create_learner() TO authenticated;
DROP POLICY IF EXISTS academy_learners_insert ON public.academy_learners;
CREATE POLICY academy_learners_insert ON public.academy_learners FOR INSERT TO authenticated
 WITH CHECK (owner_auth_id=(SELECT auth.user_id())::text AND (SELECT public.academy_can_create_learner()));
COMMIT;
