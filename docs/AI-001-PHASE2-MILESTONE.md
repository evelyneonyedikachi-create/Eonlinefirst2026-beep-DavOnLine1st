# OnlineFirst PMO — AI-001 Phase 2 Consolidated Milestone
**Date:** 8 December 2026  
**Status:** Source implementation and automated verification passed. **Day-0 not approved. Production not changed.**

## Completed, verified
1. Protected source and original assets: unchanged five-sprint source of truth, all existing sprint labs, 4 AI mentors, 9 career tracks, learning data, project submissions, graduation, XP and local storage key. The Phase 1 checkpoint remains `ai001-preservation-checkpoint-2026-12-08`.
2. Secure multi-learner **source layer**: PostgreSQL tenant schema, pseudonymous learner and educator identities, invite-only account redemption, salted scrypt passwords, session-token hashing, HttpOnly Secure Strict cookies, CSRF, same-origin write gate, rate-limited logins, and educator-assigned learner summaries.
3. Data preservation: local five-sprint progress remains authoritative unless the learner explicitly exports a JSON backup and opts into saving or restoring private server data. Optimistic version numbers stop silent device overwrites; screenshot previews remain local.
4. Privacy and safeguarding: new private accounts disabled by default; privacy notice discloses future voluntary central data storage; legacy Express routes that previously claimed fictional email delivery are blocked while their code remains in history. New email endpoints do not claim inbox delivery from provider acceptance.
5. Educational assessment: deterministic non-grading evidence checks; new rubric checklist for each of the 5 existing sprints; AI cannot invent passing tests or numerical grades; practice sprint completion marked self-reported, and descriptions require actual learner input.
6. AI operating controls: invite-only sessions required before model calls; SQL-backed per-learner default 6/day and total studio default 35/day; restricted prompt size and model output. No public registration, payments, marketing, new domain or paid upgrade.
7. Reproducible checks and build: GitHub Actions run **48119620311**, jobs `test` and `schema`, both **SUCCESS**. Existing preservation check **14/14**, pure security tests **9/9**, TypeScript `tsc --noEmit` **PASS**, Vite production build **PASS**, PostgreSQL migration applied to throwaway DB and cross-tenant FK fixture **PASS**.
8. Source changes are in the draft PR branch `ai001-hardening-2026-12-08`. GitHub PR #1 remains unmerged.

## Important boundaries — NOT tested or deployed
- No database created or modified for production learners; the existing Neon projects are for other products and must never be repurposed for this application.
- No existing real browser-local student data was copied or deleted. An actual student-device JSON backup is still needed before the first live schema/data migration.
- Real HTTPS session, invitation, cookie, identity isolation, learner upload, educator panel, Gemini requests and email sending have NOT been end-to-end tested against a deployed preview.
- No verified guardian consent records, provider data-processing assessment, institutional role audit, data subject deletion tooling, retention schedule or independent security review yet.
- Database tenant-scoped SQL and foreign keys are useful but not equivalent to independent institutional-grade database row-level security or penetration testing.
- AI output assessment remains formative, not an official grade; no qualified educator calibration for rubric accuracy completed.
- Global API request caps do not replace Gemini account-level billing caps and usage alerts.
- Proprietary AI Studio source mirror is publicly visible on GitHub and needs a separate confidentiality review before commercialisation.
- `bun.lock` remains older than the new dependency set; CI successfully used npm install; reproducible Bun production install is still an acceptance check.

## Genuine blockers and intervention points
1. **Vercel Hobby quota:** API deployment rejected at the 100/day limit; do not purchase a paid upgrade. Retest only when reset occurs.
2. **Dedicated storage:** approve/provision a separate free-only AI Studio database within quota; never store learners in Deutsch Schreibakademie, GrantPulse or JD Playground databases.
3. **Learner backup:** export and verify recovery from the learner's current browser before structural migration or enabling private sync.
4. **Account/legal setup:** private invitations need recorded guardian/institutional permission; privacy/retention responsibilities must be reviewed before external minors join.
5. **Preview testing:** full five-sprint user-device walkthrough, current Gemini model and quota tests, email sender acceptance/delivery and repeat XP verification are still pending.
6. **Automatic retry:** attempted a one-week preview retry automation; creation failed because all five scheduled-task slots are in use. No existing task was changed.

## Next milestone
- Complete build/preview only after Vercel quota is available.
- Validate API negative/positive authentication, cross-account isolation and device migration using pseudonymous test identities.
- Verify every existing lab and the five project submissions, reporting before/after behaviour.
- Obtain real-device backup, privacy/security signoff, educator assessment validation and confirmed fee-free dedicated hosting before authorizing any institutional pilot.
- Only then open PR for review; do not merge or promote before all required tests pass.

**PMO acceptance:** Phase 2 source development provisionally complete; Day-0 readiness still withheld. All existing working assets preserved in source and no live learner data modified.
