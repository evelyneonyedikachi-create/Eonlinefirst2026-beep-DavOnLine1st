# DS-001 Phase 2B — Preservation, Reconciliation and Security Milestone
**8 December 2026 | Not Day-0 ready | No real student data migrated**

## Scope and preservation
Existing branch: `david-deutsch-akademie`, recoverable checkpoint `ds001-pre-evolution-backup-2026-12-08`.
Same existing `academy/` application and original local key `david_deutsch_academy_v2` retained. Existing 13 grammar rules, 8 reading themes, 8 writing prompts, 3+1 weekly schedule, handwriting practice, oral option, correction method, personal settings, submissions and archive remain structurally unchanged. No existing student progress was deleted. No production deployment of Phase 2B has occurred.

## Before/after inventory

| Feature | Before | Phase 2B source state |
| --- | --- | --- |
| Local data export | Complete v2 JSON export | Preserved; checksum metadata and timestamp added in previous phase; originals remain local |
| First learner migration | No verified isolated migration | Invite-only migration portal, write-once original snapshot archived before first import, verified readback |
| Second-device import | Google Sheet prototype could conflate devices | Conflict-preserving merge of two independent JSON backups, original second-device receipt archived, CAS revision check before mutation, verify readback |
| Same-key submissions/drafts | One value could overwrite another | Primary value plus alternate full versions in `reconciliation.conflicts`; immutable originals in server receipts |
| Duplicate attempts / exam sessions | Risk of repeating | Stable ID or key+date deduplication, alternate versions retained in conflict journal |
| Mastery | Evidence per completed exercise | Distinct evidence keys counted once; conflicting evidence retained for manual review |
| Parent/tutor permissions | Potential to read raw progress and backups | Direct raw progress and migration-receipt SELECT restricted to learner role. Authorized parent/tutor receives only aggregate `academy_summary_v1` |
| Learner registration | Invited auth account could create profiles freely | Additional operator-managed enrollment allowlist; unapproved account is denied at RLS policy |
| Credentials | Legacy shared-code Google sync | Disabled. Neon Managed Better Auth is configured invite-only; no passwords or API secrets in GitHub |
| Cross-device | Not reliable | Manual, consent-based import and reconciliation prepared; continuous automatic sync intentionally OFF pending real device auth/merge tests |
| Original pedagogy | 13 rules / 8 themes / 8 topics / 3+1 | Preserved, regression verified |

## Verification evidence

- `academy/tests/regression-baseline.js`: **22/22** existing-asset and education-logic source checks pass.
- `academy/tests/reconciliation.test.js`: **22/22** synthetic tests pass, covering two-device unique records, conflicting submissions, grammar, vocabulary, oral sessions, exam history, repeat-import idempotence and input immutability.
- Neon isolated test branch `ds001-isolation-regression-2026-12-08`: two fabricated learners inserted (no real identities). Under `SET ROLE authenticated` with no signed JWT, visible learners/progress/receipts = **0/0/0**. Direct progress UPDATE and DELETE privileges denied. This establishes anonymous denial, **not two real authenticated users**.
- Staging synthetic receipts: two distinct original JSON backups on one learner, two distinct SHA-256 source hashes, **both match stored bytes**, both submitted text versions readable after storage.
- Portal import-flow mock: archived second device, 2 confirmations, conflict merge, compare-and-swap revision 1→2, verified readback of unique tasks and both submission versions. **Not a real authenticated HTTP call**. Database backups are source receipts, not user-device backups.
- Staging unauthorized learner INSERT was rejected with SQLSTATE 42501 at row-level security after invite-only permission check was repaired (initial missing permission on allowlist was fixed using a security-definer boolean check).
- Staging unauthorized `academy_summary_v1` call was rejected with SQLSTATE 42501.
- Neon production branch: **0 accounts, 0 profiles, 0 progress, 0 migration receipts, 0 enrollment allowlist rows** as last confirmed.
- Script parsing: `reconcile.js`, `secure-profiles.js`, `sync-ui.js`, `weekly.js` verified; no credentials included.
- `academy/db/002_privacy_parent_summary.sql` and `academy/db/003_invite_only_enrollment.sql` are additive security migrations executed on staging and production schema.

## Security / permissions decisions

- **Raw migration backups are learner-only**; parents, tutors, educators and institutional viewers must not retrieve raw migration receipts through normal application access.
- Parent/tutor/educator views use aggregate counts, completed task identifiers and vocabulary goals from `academy_summary_v1` with explicit per-profile access. Parent/tutor must not receive learner's raw text in the parent dashboard.
- Owner/operator-managed enrollment allowlist is not readable from the client role.
- No open registration, payments, public pricing or personal account credentials.
- No automatic destructive resets; historical browser data not migrated from unsanctioned devices.
- Student and parent access is only authorized by backend row-level security—not trust in a UI-only role selector.

## Outstanding acceptance blockers

1. **Actual device exports:** David's mobile and laptop must each export separate original v2 JSON. Preserve both; compare SHA-256 displayed at export and verified at import. The assistant cannot access those browser records.
2. **Real invite-only accounts:** No Neon Auth users created, no verified learner or parent login. The enrollment allowlist is empty, intentionally preventing a user without explicit operator grant from creating profiles. Identity invitations, email verification and role membership require authorized real-user setup. Never invent student credentials.
3. **Authenticated end-to-end testing:** Neon session cookie/JWT compatibility, RLS with two real distinct authenticated users, first- and second-device migration, restoration, and mobile browser compatibility have not been verified.
4. **Continuous sync:** Account-scoped automatic phone/laptop synchronization is deliberately not yet enabled. Manual import/merge is implemented but must be proven with real sessions first.
5. **Deployment:** Production attempt rejected by daily quota; preview attempt without target was also rejected by Vercel Hobby API daily quota HTTP 402 `api-deployments-free-per-day`. No paid upgrade or Vercel security settings change made; existing live Academy remains untouched.
6. **Independent education and accessibility:** No qualified Austrian-language educator has scored a calibration set, and no Phase 2B live browser/device, WCAG, or load test has occurred.

## Source and deployment

GitHub branch: `david-deutsch-akademie`; no replacement repository.
New files: `academy/reconcile.js`, `academy/tests/reconciliation.test.js`, `academy/db/002_privacy_parent_summary.sql`, `academy/db/003_invite_only_enrollment.sql`.
Modified: `academy/secure-profiles.js` + `academy/secure-profiles.html`. Existing production is a prior release and **does not contain these Phase 2B changes**.

## PMO status

**Milestone acceptance: PARTIAL.** Database isolation foundation and synthetic reconciliation integrity checks verified, original educational functionality preserved. **Day-0 remains withheld**. Next action after Vercel deployment capacity and invited-user setup: test authorized phone+laptop backups and two-user RLS in preview; then enable controlled per-profile sync, complete independent teaching and accessibility evaluation, and only then promote to production.
