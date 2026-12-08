# DS-001 — Consolidated Live Integration & Day-0 Acceptance Report

**Issued:** 8 December 2026 (Europe/Vienna)  
**Decision:** **NOT ACCEPTED — mandatory live acceptance gates remain open.**  
**Scope:** Existing `academy/` application and dedicated Neon `deutsch-schreibakademie-private`. No new user-facing features or production promotion authorized.

## 1. Preservation and recovery

- Production application remains unchanged at `https://david-deutsch-schreibakademie.vercel.app/`.
- Original training methodology retained: 13 grammar rules, 8 reading themes, 8 writing topics, 3 grammar + 1 handwriting task per week, correction process, optional oral training and original local browser key `david_deutsch_academy_v2`.
- Source baseline branch `ds001-pre-evolution-backup-2026-12-08` retained.
- Pre-live release-candidate checkpoint branch **`ds001-phase2b-prelive-2026-12-08`** created from current working branch. Do not overwrite or delete.
- Existing ready production deployment (rollback candidate): `dpl_4htngrAxCqZzW2ptSnqybdb54SyB`.
- No real learner record or browser backup was imported into Neon. Production Neon count verified: 0 auth users, 0 enrolled learners, 0 progress rows, 0 migration receipts, 0 enrollment allowlist rows.
- The previous Google Sheet's Sync Storage was previously verified empty except for column headers. Not a real progress backup.

## 2. Actual backup verification — OPEN / BLOCKING

PMO checklist was marked complete by the owner; independent access/verification is **NOT complete**.

Searched the current conversation attachments and personal Library, as well as the connected Google Drive by common backup filenames and application export terms, plus MIME-type `application/json`. No David phone or laptop JSON backup files were found. No genuine file size, export metadata or SHA-256 digest has therefore been verified.

Required secure intake: retain **two separate original files**, one exported from the phone and one from the laptop; place in a private owner-access-controlled folder on the already connected Google Drive (never a public GitHub repo, public URL or message body), and provide the folder/file link or make the exact files accessible in this project. Verify both are v2 backups, calculate each file SHA-256 over the **original bytes**, inspect record counts and difference summary **without exposing student prose in the report**. Retain the originals unchanged even after successful cloud import and compare exported vs imported canonical snapshots.

Do not infer backup integrity from the PMO checklist or from synthetic test fixtures.

## 3. Source and database checks — PASSED WITH LIMITED SCOPE

| Test suite / observation | Result | Scope |
|---|---|---|
| Educational baseline | **22/22 PASS** | Code-level curriculum/training structure checks |
| Synthetic reconciliation | **22/22 PASS** | Unique progress and essays, competing versions, deduplication, repeat merge, oral/exam histories |
| Static accessibility/functional preflight | **25/25 PASS** | HTML language, viewport, label associations, landmarks, JS syntax, consent checks, responsive CSS rules and safety guards |
| Synthetic protected portal import | **PASS** | Mocked RPC response, second-device conflict, explicit confirmation, revision CAS 1→2, verified readback of both submission versions |
| Synthetic database receipt integrity | **PASS** | Isolated Neon test branch has two independent JSON source receipts; both stored SHA-256 hashes match backup content |
| Unauthenticated data read | **PASS (denied)** | No-signed-identity role sees no test profiles, progress or receipts |
| Unauthorized profile creation | **PASS (denied)** | Row-level policy rejects unauthorized INSERT SQLSTATE 42501 |
| Unauthorized parent summary access | **PASS (denied)** | `academy_summary_v1` rejects missing JWT identity SQLSTATE 42501 |
| Raw update/delete restriction | **PASS** | Authenticated client role lacks direct modification privilege; migration uses controlled RPC |
| Genuine two-user session isolation | **NOT TESTED** | Requires real signed identities and tokens |
| Real learner migration / restoration | **NOT TESTED** | Requires actual exported files |
| Actual mobile/tablet/browser and screen-reader access | **NOT TESTED** | Requires deployed Phase 2B preview |
| AI feedback educational accuracy | **NOT INDEPENDENTLY VALIDATED** | Requires qualified Austrian German educator |
| Automated cross-device live synchronization | **NOT VERIFIED; DISABLED** | Awaiting real test of migration and conflict reconciliation |

Static source checks are not WCAG conformance audits or practical screen-reader tests.

## 4. Security and permissions decisions

- Dedicated Neon Frankfurt project, separate from GrantPulse/LernPilot; invite-only Managed Better Auth, sign-up disabled, local host disabled.
- Authenticated learner access requires a valid identity and operator enrollment allowlist.
- Row-level policies restrict raw progress and migration receipts to learner role. Parents and tutors should **not** have raw backup access. An access-granted parent/tutor receives only aggregate counts and completion keys via `academy_summary_v1`.
- Original individual source snapshots retained, conflict alternatives recorded in `reconciliation.conflicts`; identical attempts and exam sessions deduplicated.
- Cloud revisions use compare-and-swap; stale parallel updates must not overwrite progress.
- Legacy single-code Google Sheets sync is disabled and retained privately in code for recovery only.
- **Critical unverified integration:** browser's current direct cross-site Managed Better Auth session/JWT retrieval and cookie behaviour has not been validated; no session credentials have been supplied or invented. Neon guidance encourages its managed SDK to obtain an authenticated session token; do not assume working sessions from static checks.
- No raw learner data, passwords, signing keys or financial details committed to GitHub.

## 5. Deployment and rollback — BLOCKED

- Attempted a preview deployment with the same existing Vercel project and full current Academy asset bundle. Vercel API responded **HTTP 402** `api-deployments-free-per-day` (more than 100 Hobby deployments, retry in approximately a day). No deployment created.
- Current production alias and code independently queried; production responds 200, but `/secure-profiles.html` responds 404 and the live `/weekly.js` does not contain Phase 2B backup code. **Phase 2B is NOT LIVE.**
- Existing production deployment `dpl_4htngrAxCqZzW2ptSnqybdb54SyB` remains ready and identifiable as the previous stable rollback candidate.
- Planned promotion/rollback: deploy **preview only** when quota permits; verify account/session authentication, no-sign-up restrictions, tenant isolation, import/restore, two-device conflict reconciliation, accessibility and teaching tests. Retain original ready deployment as rollback candidate. Promote only after all acceptance gates pass; if post-release errors arise, revert alias/traffic to the last verified production deployment. **No production changes made.**
- No billing upgrade, new task, automation or domain purchase authorized or performed.

## 6. Austrian educational alignment — DESK CHECK ONLY

Official source: https://www.matura.gv.at/srdp/unterrichtssprache and official 2026 assessment documents https://www.matura.gv.at/downloads/download/Beurteilungsdokumente%20SRDP%20Unterrichtssprache.

The original short practice assignments remain introductory classroom exercises, **not** full official Matura simulations. The optional practice module contains its own texts, no copyrighted examination text reproduction, and labels AI ratings as indicative. The official SRDP emphasizes source-based writing, task completion, text structure and linguistic quality. A desk review confirms the app's four-criterion feedback is educationally related but **does not establish official rubric equivalence or AI grading accuracy**. An independent qualified German educator has **not yet validated** the feedback against anonymized graded writing samples.

Official Austrian AHS Oberstufe curriculum changes are scheduled to phase in from 1 September 2027; any later certification claim must account for curriculum version.

## 7. Mandatory release blockers

1. **Owner action:** make both actual backup JSON files accessible by an approved private route and confirm they correspond to the correct phone and laptop. No real-data upload/import until validated.
2. **Access activation:** owner/operator enrolls real invite-only learner and parent accounts and authorizes membership without exposing passwords to the chat/GitHub. The database is currently empty and the allowlist denies unapproved creation.
3. **Vercel quota:** preview deployment currently blocked by Hobby quota. No upgrade approved.
4. **Live testing:** authenticated two-user isolation, complete migration/restore, verified multi-device synchronization, reviewability of conflicting drafts, Safari/mobile, keyboard/screen reader, device access and load/performance cannot be accepted from static results.
5. **Education:** independent Austrian German tutor/teacher review of real anonymized model outputs is missing.

## 8. Consolidated PMO acceptance decision

**NOT DAY-0 READY. DO NOT PROMOTE.**  
Verified outcomes: preserved original source and pedagogy, repeatable synthetic reconciliation, isolated database schema with access controls, pre-live checkpoint, known rollback candidate, no recorded production learner changes.  
Not verified: authentic backups, real user sessions, phone/laptop cross-device sync, live preview, qualified educator assessment, device/accessibility acceptance.  
Next eligible action is genuine private backup intake + preview testing after Vercel quota resets; release remains conditional on all gates.
