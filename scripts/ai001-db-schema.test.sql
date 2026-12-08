-- AI-001 ephemeral PostgreSQL integration checks. Run ONLY against a throwaway test DB.
-- The entire fixture rolls back; no real learner data is accessed.
BEGIN;
DO $$
DECLARE
  org_a uuid; org_b uuid;
  educator_a uuid; learner_a uuid; learner_b uuid;
  count_a integer;
BEGIN
  INSERT INTO ai001_organizations(code,display_name) VALUES('qa-tenant-a','Test A') RETURNING id INTO org_a;
  INSERT INTO ai001_organizations(code,display_name) VALUES('qa-tenant-b','Test B') RETURNING id INTO org_b;
  INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash,guardian_approval_recorded)
   VALUES(org_a,'qateacher_001','QA Tutor','educator','test-hash',true) RETURNING id INTO educator_a;
  INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash,guardian_approval_recorded)
   VALUES(org_a,'qalearner_001','QA One','learner','test-hash',true) RETURNING id INTO learner_a;
  INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash,guardian_approval_recorded)
   VALUES(org_b,'qalearner_002','QA Two','learner','test-hash',true) RETURNING id INTO learner_b;
  INSERT INTO ai001_educator_learners(org_id,educator_id,learner_id) VALUES(org_a,educator_a,learner_a);
  INSERT INTO ai001_progress(learner_id,org_id,payload)
    VALUES(learner_a,org_a,'{"xp":120,"completedSprints":[]}'::jsonb);
  INSERT INTO ai001_progress(learner_id,org_id,payload)
    VALUES(learner_b,org_b,'{"xp":450,"completedSprints":["sprint-1"]}'::jsonb);
  SELECT count(*) INTO count_a FROM ai001_progress WHERE org_id=org_a;
  IF count_a<>1 THEN RAISE EXCEPTION 'Tenant-scoped progress query returned wrong count'; END IF;
  BEGIN
    INSERT INTO ai001_educator_learners(org_id,educator_id,learner_id) VALUES(org_a,educator_a,learner_b);
    RAISE EXCEPTION 'Cross-tenant association incorrectly accepted';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO ai001_progress(learner_id,org_id,payload) VALUES(learner_b,org_a,'{}'::jsonb);
    RAISE EXCEPTION 'Cross-tenant progress write incorrectly accepted';
  EXCEPTION WHEN foreign_key_violation OR unique_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash)
     VALUES(org_b,'qalearner_001','Duplicate','learner','test-hash');
    RAISE EXCEPTION 'Non-unique learner handle accepted';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;
  RAISE NOTICE 'AI-001 test: tenant keys, learner assignment FK, progress FK, unique handles PASS';
END $$;
ROLLBACK;
