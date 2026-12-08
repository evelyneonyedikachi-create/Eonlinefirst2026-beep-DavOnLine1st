# DS-001 — Asset Preservation Baseline (8 December 2026)

**Scope:** Existing `academy/` application on the independent branch `david-deutsch-akademie`. This is a preservation and audit checkpoint, not a declaration of Day-0 readiness.

**Recoverable pre-change checkpoint:** GitHub branch `ds001-pre-evolution-backup-2026-12-08` created from the application branch *before* DS-001 functional changes. Retain the checkpoint until end-to-end migration tests and user-device exports have succeeded.

## Current asset inventory

| Asset / workflow | Baseline implementation | Preservation requirement |
| --- | --- | --- |
| Public site | White/light OnlineFirst-branded Deutsch Schreibakademie with responsive sidebar and mobile preview | Preserve visual system, German-first UI and accessibility |
| Wochenplan | Rotating four tasks/week: Mon/Wed/Fri grammar and weekend handwriting | Preserve 3+1 cadence, date-based weeks and all backlog |
| Grammar corpus | 13 defined grammar rules, 8 reading themes, 12 sentences/theme, 5 designed errors/exercise; rule explanations with easy/complex examples | Keep unchanged unless verified factual error |
| Grammar practice | Select five faulty sentences, rewrite, write two paragraphs (120–200 total words), correction attempt before sample, save/autosave | Preserve all original submissions and drafts |
| Writing | 8 existing prompts, 2 text types (Leserbrief and Erörterung), free topic selector, 40-minute handwritten practice and persisted timer | Preserve topics, selected topic/week and attempted work |
| Oral | Optional topic-linked two-minute free-speaking timer, microphone recording/playback, optional server-side Gemini audio feedback | Preserve optionality; no mandatory audio storage |
| Scan & feedback | Optional PDF/JPG/PNG handwriting transcription and teacher-style AI feedback with revision prompts | No fictional success; prevent non-consensual uploads |
| Wortschatz & Ausdruck | Curated replacement suggestions; repetition counts from actual stored text; 3 personal word goals | Preserve provenance, counts and goals |
| Übungsarchiv | Prior weeks, work-in-progress, historical snapshots, text transcript drafts, report history | Preserve complete records and view-only snapshots |
| Fortschritte | Completion, attempts, overdue work, grammar mastery from reviewed evidence, import/export | Preserve historical continuity |
| Sync groundwork | Google Apps Script + private Sheet and Vercel proxy/parent dashboard UI (pairing still unconfigured) | **Not yet production-safe for multiple learners**: shared codes and single `david` storage row |
| Parent view | Parent-only read-only summary guarded by parent access code (requires backend setup) | No anonymous student access |
| AI | Gemini `/api/analyze` and `/api/oral` with opt-in usage; key required | Rate/cost limits and provider/model verification outstanding |
| Browser data | `localStorage['david_deutsch_academy_v2']` stores learner state | **Cannot be backed up remotely from GitHub**. Export from David's device before any migration |
| Branding | Header "Deutsch Schreibakademie" with OnlineFirst; legacy David-specific examples and named deployment | Remove personal references only in new generic product UI, not historical source/data |
| Custom educator/admin / billing | Not implemented | Do not imply operational or expose public registration |

### Preserved learner-state fields

`completed`, `grammarWork`, `attempts`, `reports`, `deadline`, `writingActive`, `mastery`, `masteryEvidence`, `rulesViewed`, `selectedWeek`, `oralDeadline`, `oralActive`, `oralDone`, `writingTopicByWeek`, `vocabSources`, `vocabGoals`, `parentLastSent`, `submissions`, `reviewDrafts`.

**No property above should be removed or silently reset.** Extend the v2 schema with optional namespaced fields and merge defaults. Never overwrite a nonempty learner record with empty defaults.

### Baseline regression evidence

Verified with a static JavaScript execution harness (without a browser microphone, provider key, or learner's device): 16 weeks each produce exactly 3 grammar tasks and 1 writing task; each grammar task has 5 designed faults and 12 source sentences; eight core pages generate HTML; 13 rule definitions, 8 topics, and 8 themes remain defined. See `tests/regression-baseline.js`.

**Not verified:** Actual camera/microphone permissions, AI response accuracy, real parent authentication, Google Sheets write/read, cross-device conflicts, encrypted secrets, true performance at scale. There are no independent browser-session or learner-production records available through GitHub.

## Database/data backup reality

A private Google spreadsheet `David Deutsch Schreibakademie — Private Progress Sync` has the tabs `Sync Storage`, `Parent Summary`, `Sync History`. Setup is awaiting an authenticated Apps Script deployment and Vercel connection credentials. This sheet is **not** a source-of-truth backup of browser history. The data must be exported from each actual student device before any persistence migration. Keep the v2 key readable; no forced upgrade/cleanup.

## Preservation / non-destructive implementation controls

1. New capability must be additive, off by default where privacy/authentication is incomplete.
2. Keep the 3+1 plan, original prompts, 13 grammar rules, correction method, timer, archive and local save.
3. Maintain and run the regression baseline after each update.
4. New profile features require real user-scoped isolation, identity, authorization and migration verification—not a UI selector or a single shared secret.
5. Exam-aligned practice must distinguish exploratory exercises from official exams and subjective rubric feedback from objective spelling checks.
6. No public sign-up, public prices, payments, paid APIs/upgrades, or personal student details in generic demos.

## PMO priority findings

- **P1 security:** Shared-code Google Sheet prototype uses one global `david` row, not multi-tenant isolation; do **not** enable customer access. Parent view is not externally verified.
- **P1 integrity:** Writing timer automatically marks a task completed without verifying any submitted text. Correct this without altering existing historical records.
- **P1 preservation:** Local learner data cannot be copied from GitHub. Obtain real user-device export before enabling synchronization or modifying storage.
- **P2 credibility:** Limited, manually curated exercise types, uneven evaluation evidence, and AI output not calibrated against official grading.
- **P2 cost:** No per-user AI quotas or billing limits; gate operational AI with bounded request sizes and safe failures.
- **P2 privacy:** Do not sync raw student work or audio into an unverified single-record Sheet backend.

## Authoritative curriculum resources (verification checkpoint)

- Austrian official exam: https://www.matura.gv.at/srdp/unterrichtssprache
- Official German assessment and download documents: https://www.matura.gv.at/downloads/download/Beurteilungsdokumente%20SRDP%20Unterrichtssprache
- Official 2026 German exam task commentary: https://www.matura.gv.at/ (Deutsch materials, 2026)

The SRDP emphasizes **source-text-based written assignments**, differentiated text types and an official rubric; this Academy's classroom practice and AI feedback are *not* official examination evaluations. Do not copy official exam items into the app without rights review.
