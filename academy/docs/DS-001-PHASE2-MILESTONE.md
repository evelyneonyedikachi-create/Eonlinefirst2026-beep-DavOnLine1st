# DS-001 — Phase 2 Milestone & Data Preservation Report
**Date:** 8 December 2026  
**Status:** Infrastructure and gated portal implemented. Not end-to-end accepted / not Day-0 ready.

## Before and after inventory

| Area | Baseline | Phase 2 | Evidence |
| --- | --- | --- | --- |
| Learner work | Browser-only v2 progress, drafts, submissions, AI corrections, feedback, 3+1 weekly routines | Original v2 schema and learning routines still in place; no deletion or replacement | 22/22 source regression tests |
| Backups | Downloadable JSON, previously able to import over existing data | Full timestamped v2 export with SHA-256 metadata, import only to empty local history; local clearing disabled during migration | Static code and rendering checks; no device data available |
| Progress reporting | In-app summaries, prior-week archive | Downloadable local CSV (formula-prefix-safe) | Code checks; physical browser download untested |
| Device synchronization | Shared learner code / single-row Google Sheet prototype; no isolation | Shared-code sync suspended; opt-in protected migration portal added | `LEGACY_SYNC_ALLOWED=false` |
| Authentication | No enrolled accounts | Dedicated Managed Better Auth, invite-only, public sign-up disabled, verified email required | Neon Auth configuration inspected |
| Tenant separation | No central per-learner data separation | Dedicated Frankfurt Neon project; learner, permissions, progress, migration receipt tables; RLS and authenticated member checks | Neon schema/policies inspected |
| Data integrity | Local browser work only | Full original JSON migration receipts retained, create-only first import; conflicting second import archived without replacing; revision-matched future updates with previous snapshot | SQL source / schema installed; account-backed end-to-end execution pending |
| Parent/tutor access | Unconfigured parent view | Per-learner role table and read-only portal prepared | RLS role check; no invited parent accounts |
| Original educational methodology | 13 rules, 8 reading themes, 8 writing topics, original 3+1 schedule, grammar correction and optional oral practice | Unchanged | Regression suite 22/22 |

## Actual database and safety findings

- New dedicated Neon project `deutsch-schreibakademie-private`, located in Frankfurt; separate from existing projects. Main branch database `academy`.
- Neon Auth public sign-up disabled, magic-link sign-up disabled, localhost disallowed, trusted production origin set.
- RLS active for learner, member, progress and migration-receipt tables. Direct client UPDATE/DELETE of current progress denied; controlled import/update RPCs available to authenticated role only.
- An isolated Neon staging branch `ds001-isolation-regression-2026-12-08` was created for security testing.
- Staging-role tests: zero visible profiles and backups without learner identity, direct progress UPDATE and DELETE privileges denied. This **is not proof of two-user isolation or complete session security**, which requires actual invited accounts.
- Original Google Sync Storage tab was checked: only header row; it held no learner progress. There was no central learner data to back up or migrate.
- Neon main project: at last verification, 0 auth users, 0 learner profiles, 0 progress records, 0 migration receipts. No learner data migrated or overwritten.
- Public GitHub contains only non-secret SQL and client application code. All passwords/secrets withheld. **No production cookie/session or JWT flow tested with an authentic account.**

## Version history and preservation

- Original source baseline checkpoint: `ds001-pre-evolution-backup-2026-12-08`.
- Branch for development: `david-deutsch-akademie`, original mirror repository.
- Current schema was created additively without dropping pre-existing learner records or tables. SQL documented at `academy/db/001_profiles_rls.sql`.
- Local storage `david_deutsch_academy_v2` and original code for the shared-code prototype retained; prototype disabled for safety.
- No permanent learner records deleted or modified by migration. Browser backups **cannot be taken remotely**; each active device requires the student to download a JSON export in `Fortschritte`.

## Regression / acceptance

- Learning/source suite: 22/22 checks passed after Phase 2 additions.
- Data/API: Neon tables and RLS inspected; unauthenticated visibility and direct-update privileges checked on test branch.
- Source: `secure-profiles.js`, `sync-ui.js`, `weekly.js` parsed.
- Not verified: authentic sign-in with user account, actual-device browser session and cookie/JWT compatibility, RLS under two different authenticated users, first import from actual learner backup, collision/merge on two real devices, parent role invitation, screenreader/mobile E2E, performance/load, educational moderation on learner work, download physical delivery.
- No unsupported feature is declared working. No public sign-up, pricing or payments.

## Deployment verification / limitation

- **Production deployment blocked:** Vercel Hobby API returned HTTP 402 `api-deployments-free-per-day` after more than 100 deployments, with a reported reset delay of 86400 seconds. The usual API deployment method cannot publish this Phase 2 batch immediately; CLI alternative is not installed or authenticated in this execution environment. **GitHub changes are committed but NOT live.** Existing Vercel production remains on the last successfully deployed pre-Phase-2 version.
- Static syntax and source regression pass (22/22), but real production browser testing of this new release has not occurred.
- No plan upgrade or billing change was authorized or attempted.

## Genuine PMO blockers

1. **Required learner-device evidence:** export v2 backup separately from every browser used by David, retain originals, test checksums; there is no remote copy of existing learner history.
2. **Required account onboarding:** real, invite-only learner credential and separately authorized parent identity; 0 Neon auth users currently. Do not invent credentials or expose parent/student passwords.
3. **Required authenticated E2E:** verify token issuing, same-origin cookies, and JWT-backed RLS via real learner/parent sessions. Keep migration manual until this passes.
4. **Required cross-device conflict merge:** Phase 2 stores second-device snapshot without overwriting first; an administrator-supervised merge flow is still needed before automatic sync can safely start.
5. **Education / regulatory:** a qualified Austrian-language tutor must assess example AI feedback; student privacy/consent and retention documents still need review.

## Next implementation milestone

Invite-only account acceptance test and verified migration of existing local history (first device, then safe conflict reconciliation for second). After that, enable per-learner sync and parent/tutor dashboards only for explicitly granted roles. **Day-0 not approved.**
