# OnlineFirst PMO — AI-001 Phase 3 Consolidated Day-0 Acceptance Report

**Issued:** 8 December 2026  
**Decision:** **DAY-0 NOT ACCEPTED — preview and live-service tests outstanding**  
**Scope:** AI Studio only; not Deutsch Schreibakademie, LernPilot, GrantPulse or JD Playground.

## 1. Completed and independently evidenced
- **Dedicated free-tier Neon project:** `onlinefirst-ai-studio-private`, hosted in Frankfurt (`aws-eu-central-1`), created under the existing Free account. No paid upgrade requested.
- **Applied new additive schema** to its empty `ai001` database: ten tables (`ai001_organizations`, `ai001_users`, `ai001_invites`, `ai001_sessions`, `ai001_progress`, `ai001_educator_learners`, `ai001_usage_daily`, `ai001_global_usage`, `ai001_rate_limit`, `ai001_audit`). Verified zero tenants, learners, progress records, sessions or invitations after migration.
- **Preview-only secrets and flags** set in Vercel, restricted to branch `ai001-hardening-2026-12-08`: dedicated database URL, independently generated auth pepper, invited-account flags, six AI requests per learner per day, 35 across the app per day. Existing Gemini key was left untouched. Preview-only model configured as `gemini-3.5-flash-lite` (provider entitlement not yet tested).
- **Backwards-compatible implementation:** preserved old browser storage key `nexus_ai_user_progress_v1`, five sprint datasets, practical labs, mentor personas, portfolio, existing assessment and XP structure. No learner data was migrated, deleted or reset.
- **Mobile defect corrected:** narrow fixed header previously placed navigation toggle beyond visible viewport; adjusted logo and action layout while preserving My Mission entry in mobile drawer.
- **Evidence-based review:** code review no longer fabricates numeric grades; five sprint educator evidence checklists clarify what can and cannot be verified.
- **Private-access source:** invitation, password, HttpOnly cookie session, CSRF, same-origin check, tenant-scoped educator overview, versioned progress uploads, explicit backup/restore and daily SQL-backed request caps. Source exists but is NOT publicly activated; live endpoint behavior remains unverified.

## 2. Verified tests
**GitHub Actions run:** https://github.com/evelyneonyedikachi-create/Eonlinefirst2026-beep-DavOnLine1st/actions/runs/48123435296  
**Branch revision tested:** `76e993698fe0284ed59eefbe19194c48a9a99f70`

| Gate | Evidence | Result |
| --- | --- | --- |
| Source asset preservation | 14 deterministic checks | PASS |
| Credential/security pure-function unit tests | 9 Node tests | PASS |
| Unauthenticated route and error gates | 6 handler tests | PASS |
| Source TypeScript/build | tsc + Vite + server bundle | PASS |
| PostgreSQL tenant integrity | Ephemeral Postgres schema and FK fixture | PASS |
| Five-sprint selector and desktop navigation | Chromium against compiled app | PASS |
| Local progress retained across browser refresh | Chromium with synthetic progress | PASS |
| Mobile navigation at 390px | Chromium; menu became clickable after source correction | PASS |
| Invite-only UI gated state | Chromium test with public build flag | PASS |

**Test limitations:** Source tests and ephemeral PostgreSQL cannot establish real multi-user sessions or live provider correctness. Browsing five sprint pages does not constitute verifying five independent learner submissions, cloud labs, certificates or portfolio publishing. Device backup was tested with synthetic state; David's actual browser data have not been independently exported/restored.

## 3. Deployment and security blockers
- **Vercel Hobby quota:** attempted new preview deployment rejected HTTP 402 `api-deployments-free-per-day` after >100 deployments. No authorized paid workaround. A fresh preview for the final commit is still missing.
- **No admin/operator account bootstrapped:** dedicated DB intentionally has no real users. A strong administrator password must be created via approved secure one-time provisioning; no password should be sent in chat or committed to GitHub.
- **Existing real learner backup:** David's work is browser-local. User must export `Mission Control > Export Progress` from the exact browser/device holding the records, then verify the JSON backup before enabling cloud sync. No automated migration.
- **Real authenticated API E2E:** missing deployed-preview tests for login, invite expiry/reuse, parent/guardian attestations, learner role separation, CSRF, logout, version conflicts, two devices, AI budget cut-off.
- **Educational integrity:** all five labs, assignment submissions and publication outputs require real browser/device testing and rubric checks with qualified educator review. Current sprint completion XP is a self-reported practice reward, not a verified credential.
- **Safeguarding and privacy:** live inquiry/safeguarding email provider acceptance, delivery and human triage not verified. Institutional guardian consent records, retention periods, access/deletion/export flows, processor agreements, and minors' data handling remain subject to review. EU hosting alone does not establish GDPR compliance.
- **AI spending:** preview-only defaults restrict request volume, but provider-level quota/charges and actual Gemini permissions have not been measured. Do not claim zero cost.

## 4. Production and scope restrictions
- **Production unchanged:** existing `main` deployment commit `99a715ab14e0191e8a08efcd0fd3f2e1a3e4aacf` remains READY at `onlinefirst2026.previewnest.site`.
- **Development PR remains draft and unmerged:** https://github.com/evelyneonyedikachi-create/Eonlinefirst2026-beep-DavOnLine1st/pull/1
- No public registration, price, subscriptions, purchases, domains or paid upgrades introduced.
- Other Neon projects and existing scheduled ChatGPT automations were not modified.

## 5. Genuine actions required before Day-0 sign-off
1. The original learner-device owner exports `Mission Control > Export Progress` and verifies the JSON is readable, retained safely, and covers actual achievements. **Do not reset browser storage.**
2. A designated administrator chooses a strong password through the secure bootstrap procedure; confirm organisational guardian-consent and data-retention policy before onboarding any minors.
3. When Vercel's existing free deployment limit resets, perform **preview only**, not main merge or production promotion; verify backend routes, credentials, actual two-device sync, all five lab and submission flows, and safeguarding email if activated.
4. Independent privacy/safeguarding and educational accuracy review before any institution or school is invited.

**PMO acceptance verdict:** Infrastructure provisioning and CI verification passed. Full Day-0 readiness is withheld until real-device backup, live service security, external AI/mail and five-sprint E2E evidence exist. No unverified changes are to be promoted.
