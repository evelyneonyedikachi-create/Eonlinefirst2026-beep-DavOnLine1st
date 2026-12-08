# DS-001 — PMO preservation, implementation and regression report
**Date:** 8 December 2026  
**Scope:** Existing `academy/` standalone application. This is a staged release; **Day-0 is NOT approved**.

## Before/after functionality inventory

| Functional asset | Before DS-001 | After this batch | Preservation verdict |
| --- | --- | --- | --- |
| Weekly learning plan | Three grammar sessions + one writing assignment per week, date-based | Same | Preserved; 16-week rotation verified |
| Grammar corpus | 13 rules, 8 themes, 12 sentences and 5 deliberate errors per session | Same | Preserved |
| Grammar corrections and two paragraphs | Original sentence correction workflow, examples, 120–200 words | Same | Preserved |
| Writing library | 8 existing prompts, 2 text types, free topic choice | Same | Preserved; not replaced |
| Timed handwriting | 40-minute persisted timer; timeout could falsely count task completed | Timer expiry saves a time attempt but no longer claims submission; student explicitly confirms finished paper submission | Improved; historical records not rewritten |
| Optional oral practice | 2-minute voluntary speaking exercise, optional local voice recording and AI feedback | Same | Preserved |
| Scan & correction | Optional text scan, correction, and review | Same | Preserved |
| Vocabulary | Repeated-word sources, examples and personal goals | Same | Preserved |
| Historical learner records | Drafts, snapshots, correction records and prior weeks | Same v2 storage and archive | Preserved structurally; actual device data export still needed |
| Parent and Google Sheet sync prototype | Single-learner sync code and private Sheet proof of concept | Same; not enabled for customer multi-user data | Unchanged; security blocker remains |
| AI language assessment | General feedback, rule labels and error suggestions | New four-criterion indicative rubric, literal-quote verification for issues and rule evidence, deterministic word count | Improved; accuracy not externally benchmarked |
| Examination practice | Existing writing / grammar / oral routines only | Added optional `Prüfungstraining`: 8 original text-based formats incl. written oral preparation, 3 adjustable difficulty levels, timer, draft, self-check, archived submissions | Added without altering original routines |
| Branding | German-first Deutsch Schreibakademie light UI | Same name/design and navigation, new examination tab | Preserved |
| Educator multi-user / RBAC | Not implemented | Not implemented | Explicitly NOT claimed ready |
| Public commerce | No public pricing, registration or active payments | Same | Restriction preserved |

## Regression evidence

**Source checkpoint:** `ds001-pre-evolution-backup-2026-12-08`  
**Working branch:** `david-deutsch-akademie`  
**Test script:** `academy/tests/regression-baseline.js`

- Baseline before functional modifications: **19/19 passed**.
- After optional exam module, timer correction and evidence validation: **22/22 passed**.
- JavaScript parser: app + backend + Google Apps Script parsed.
- Pure-page smoke: original 8 core sections generate HTML; exam page generates valid sections and controls.
- Weekly rotation tested across 16 weeks: exactly 3 grammar tasks and 1 written assignment, each grammar task 12 sentences, 5 deliberate faults.
- Mock AI assessment: fabricated quote discarded; authentic quoted rule evidence retained; word count computed from submitted text. **This is not a real Gemini evaluation.**
- Live: Vercel deployment `dpl_4htngrAxCqZzW2ptSnqybdb54SyB` in state **READY**, production alias `https://david-deutsch-schreibakademie.vercel.app/`.
- Live fetch: `/weekly.js` and `/styles.css` 200 with examination features; `/api/analyze?health=1` 200 and `{"ready":true}`; `/api/sync` GET responds 405 as intended.
- Not yet verified: interactive mobile browser E2E, actual submitted essay correctness, AI provider response quality and availability, audio device recording, secure parent RBAC, Apps Script deployment, history migration, multi-device conflict reconciliation, penetration tests, load/cost tests.

## Asset and data preservation

- **Code backup complete:** checkpoint branch in existing repository. No reset or destructive migration run.
- **Production learner-data backup incomplete:** local browser records cannot be read from GitHub/Vercel. Export must be performed from each currently used learner device, then restore-tested before central sync migration.
- **Google Sheet:** private progress prototype exists; no sheet-backed customer data migration authorized and no customer account isolation verified.
- **Confidential materials:** commercialization framework stored outside the public GitHub repository.

## Educational and compliance limitations

The official Austrian SRDP specifies text-based tasks and two independently assessed compositions in one thematic package. Existing short writing tasks and the new single-task training page are **preparatory exercises only**, not the official Matura format or a guaranteed school grading rubric. Official source: https://www.matura.gv.at/srdp/unterrichtssprache

A passing source-level regression suite does not establish accuracy, WCAG compliance, curriculum certification, security compliance or licensed-use permission. Do not recruit users, enable public registration or payments, publish prices, or expose original learner records.

## PMO intervention and next milestone

1. **Required learner-device preservation:** export real v2 progress JSON from all active browsers, retain originals, test import to separate browser.
2. **Required security decision:** adopt authenticated per-learner and per-institution storage, with tenant boundaries and parent/tutor RBAC before offering multiple profiles.
3. **Required quality gate:** tutor moderation of representative German writing samples, false-positive tests and official-rubric alignment; test the actual provider response.
4. **Next implementation milestone:** non-destructive data migration and verified private multi-device synchronization, followed by educator pilot features under access control.

**Day-0 acceptance status: NOT MET.** 
