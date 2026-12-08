-- AI-001: apply ONLY to a dedicated AI Studio database after a verified backup.
-- Additive bootstrap schema. Never run on Deutsch Schreibakademie, GrantPulse or JD Playground.
-- PostgreSQL 16+; no destructive DDL. Invite-only, pseudonyms, no student email or DOB required.
BEGIN;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS ai001_organizations (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 code varchar(40) NOT NULL UNIQUE,
 display_name varchar(120) NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ai001_users (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 org_id uuid NOT NULL REFERENCES ai001_organizations(id),
 handle varchar(40) NOT NULL UNIQUE,
 display_name varchar(60) NOT NULL,
 role varchar(12) NOT NULL CHECK (role IN ('learner','educator','admin')),
 password_hash text NOT NULL,
 guardian_approval_recorded boolean NOT NULL DEFAULT false,
 active boolean NOT NULL DEFAULT true,
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE (id,org_id)
);
CREATE INDEX IF NOT EXISTS ai001_users_org ON ai001_users(org_id);

CREATE TABLE IF NOT EXISTS ai001_invites (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 org_id uuid NOT NULL REFERENCES ai001_organizations(id),
 inviter_id uuid NOT NULL,
 role varchar(12) NOT NULL CHECK(role IN ('learner','educator')),
 token_hash char(64) NOT NULL UNIQUE,
 guardian_approval_recorded boolean NOT NULL DEFAULT false,
 expires_at timestamptz NOT NULL,
 used_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY (inviter_id,org_id) REFERENCES ai001_users(id,org_id)
);

CREATE TABLE IF NOT EXISTS ai001_sessions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 org_id uuid NOT NULL,
 user_id uuid NOT NULL,
 token_hash char(64) NOT NULL UNIQUE,
 expires_at timestamptz NOT NULL,
 revoked_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY (user_id,org_id) REFERENCES ai001_users(id,org_id)
);
CREATE INDEX IF NOT EXISTS ai001_sessions_user ON ai001_sessions(user_id,expires_at);

CREATE TABLE IF NOT EXISTS ai001_progress (
 learner_id uuid PRIMARY KEY,
 org_id uuid NOT NULL,
 payload jsonb NOT NULL CHECK (jsonb_typeof(payload)='object'),
 version bigint NOT NULL DEFAULT 1 CHECK(version>=1),
 updated_at timestamptz NOT NULL DEFAULT now(),
 FOREIGN KEY (learner_id,org_id) REFERENCES ai001_users(id,org_id)
);
CREATE INDEX IF NOT EXISTS ai001_progress_org ON ai001_progress(org_id);

CREATE TABLE IF NOT EXISTS ai001_educator_learners (
 org_id uuid NOT NULL REFERENCES ai001_organizations(id),
 educator_id uuid NOT NULL,
 learner_id uuid NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY (educator_id,learner_id),
 FOREIGN KEY (educator_id,org_id) REFERENCES ai001_users(id,org_id),
 FOREIGN KEY (learner_id,org_id) REFERENCES ai001_users(id,org_id)
);

CREATE TABLE IF NOT EXISTS ai001_usage_daily (
 org_id uuid NOT NULL,
 user_id uuid NOT NULL,
 day date NOT NULL DEFAULT CURRENT_DATE,
 requests integer NOT NULL DEFAULT 0 CHECK(requests>=0),
 PRIMARY KEY(user_id,day),
 FOREIGN KEY(user_id,org_id) REFERENCES ai001_users(id,org_id)
);
CREATE TABLE IF NOT EXISTS ai001_global_usage (
 day date PRIMARY KEY DEFAULT CURRENT_DATE,
 requests integer NOT NULL DEFAULT 0 CHECK(requests>=0)
);
CREATE TABLE IF NOT EXISTS ai001_rate_limit (
 bucket varchar(100) NOT NULL,
 window_start timestamptz NOT NULL,
 attempts integer NOT NULL DEFAULT 0 CHECK(attempts>=0),
 PRIMARY KEY(bucket,window_start)
);
CREATE TABLE IF NOT EXISTS ai001_audit (
 id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
 org_id uuid,
 user_id uuid,
 event varchar(70) NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS ai001_audit_tenant ON ai001_audit(org_id,created_at DESC);

COMMENT ON TABLE ai001_progress IS 'Learner progress; access only via authenticated tenant- and learner-scoped server functions. Do not query directly from the browser.';
COMMENT ON TABLE ai001_audit IS 'Security event metadata only; no prompts, student submissions or raw IP addresses.';
COMMIT;
