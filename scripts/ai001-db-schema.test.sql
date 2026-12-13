-- AI-001 ephemeral PostgreSQL integration checks. Run ONLY against a throwaway test DB.
-- The entire fixture rolls back; no real learner data is accessed.
BEGIN;
DO $$
DECLARE
  org_a uuid; org_b uuid;
  educator_a uuid; learner_a uuid; learner_b uuid;
  count_a integer;
  next_version bigint;
  next_count integer;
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
    UPDATE ai001_progress SET org_id=org_a WHERE learner_id=learner_b;
    RAISE EXCEPTION 'Cross-tenant progress update incorrectly accepted';
  EXCEPTION WHEN foreign_key_violation THEN NULL;
  END;
  BEGIN
    INSERT INTO ai001_users(org_id,handle,display_name,role,password_hash)
     VALUES(org_b,'qalearner_001','Duplicate','learner','test-hash');
    RAISE EXCEPTION 'Non-unique learner handle accepted';
  EXCEPTION WHEN unique_violation THEN NULL;
  END;

  -- Optimistic writes must not silently overwrite a newer copy.
  UPDATE ai001_progress SET version=version+1
    WHERE learner_id=learner_a AND org_id=org_a AND version=1
    RETURNING version INTO next_version;
  IF next_version <> 2 THEN RAISE EXCEPTION 'Progress version did not increment'; END IF;
  UPDATE ai001_progress SET version=version+1
    WHERE learner_id=learner_a AND org_id=org_a AND version=1;
  IF FOUND THEN RAISE EXCEPTION 'Stale progress version overwrote newer work'; END IF;

  -- Durable per-user/day and global/day counters must reject an over-limit update.
  INSERT INTO ai001_usage_daily(org_id,user_id,day,requests)
    VALUES(org_a,learner_a,CURRENT_DATE,1);
  INSERT INTO ai001_usage_daily(org_id,user_id,day,requests)
    VALUES(org_a,learner_a,CURRENT_DATE,1)
    ON CONFLICT(user_id,day) DO UPDATE SET requests=ai001_usage_daily.requests+1
    WHERE ai001_usage_daily.requests < 2 RETURNING requests INTO next_count;
  IF next_count <> 2 THEN RAISE EXCEPTION 'Per-user usage did not increment'; END IF;
  INSERT INTO ai001_usage_daily(org_id,user_id,day,requests)
    VALUES(org_a,learner_a,CURRENT_DATE,1)
    ON CONFLICT(user_id,day) DO UPDATE SET requests=ai001_usage_daily.requests+1
    WHERE ai001_usage_daily.requests < 2;
  IF FOUND THEN RAISE EXCEPTION 'Per-user usage incorrectly exceeded its limit'; END IF;

  INSERT INTO ai001_global_usage(day,requests) VALUES(CURRENT_DATE,1);
  INSERT INTO ai001_global_usage(day,requests) VALUES(CURRENT_DATE,1)
    ON CONFLICT(day) DO UPDATE SET requests=ai001_global_usage.requests+1
    WHERE ai001_global_usage.requests < 2 RETURNING requests INTO next_count;
  IF next_count <> 2 THEN RAISE EXCEPTION 'Global usage did not increment'; END IF;
  INSERT INTO ai001_global_usage(day,requests) VALUES(CURRENT_DATE,1)
    ON CONFLICT(day) DO UPDATE SET requests=ai001_global_usage.requests+1
    WHERE ai001_global_usage.requests < 2;
  IF FOUND THEN RAISE EXCEPTION 'Global usage incorrectly exceeded its limit'; END IF;

  RAISE NOTICE 'AI-001 test: tenant keys, learner assignment FK, progress FK, unique handles, version conflict and quota caps PASS';
END $$;
ROLLBACK;
