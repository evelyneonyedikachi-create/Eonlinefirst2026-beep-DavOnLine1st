# AI-001 — Preservation Baseline, Review and Regression Register
**Date:** 8 December 2026  
**Scope:** OnlineFirst AI Studio, Vercel-linked GitHub mirror. **Not Deutsch Schreibakademie.**

## Source identity and recovery
- AI Studio original: `onlinefirst2026-beep/DavOnLine1st` (upstream updates are outside the connected edit account).
- Deployable mirror: `evelyneonyedikachi-create/Eonlinefirst2026-beep-DavOnLine1st` (PUBLIC).
- Existing production project: `onlinefirst2026-beep-dav-on-line1st`; custom domain: `onlinefirst2026.previewnest.site`.
- Protected source checkpoint: `ai001-preservation-checkpoint-2026-12-08` created from main before functional changes.
- Working feature branch: `ai001-hardening-2026-12-08`. Production main has not been merged with this unverified batch.
- Old sync workflow ran every 30 minutes and used `git reset --hard upstream/main` plus force push; replaced on main with a safe merge that fails on conflicts and never discards local work.

## Before-and-after asset inventory

| Existing asset | Baseline | AI-001 feature branch status |
|---|---|---|
| Five sprints | 1–5 with original curriculum, timeline, milestones, labs, quizzes and deliverables | Preserved; no sprint source data replaced |
| AI mentors | Four persona experiences, chat, review, challenge | Preserved UI; added protected Vercel handlers and truthful errors |
| Interactive labs | Finance, NLP, vision, agent, portfolio / red-team sandboxes | Retained; Sprint 2 NLP API now has a serverless endpoint with labelled offline mode |
| Career pathways | Nine career options and program cards | Preserved; added educational/salary disclaimer |
| Commitment and progress | Local browser XP, milestones, badges, 50/300 XP awards | Preserved original key and XP amounts; first-use fake progress removed; repeated sprint XP prevented |
| Submission history | JSON progress, uploaded screenshot previews, portfolio projects | Preserved existing records; complete JSON export replaces previously incomplete backup |
| Intro video / landing | Video-first entry, navigation and branded visual UI | Preserved; minor age-inclusive language corrections |
| Graduation / portfolio | Completed sprint summary and portfolio workflow | Preserved; not rewritten |
| Consultation form | Front-end reported success even on error; Express handler logged details without sending email | Front-end now reports errors truthfully; protected Resend serverless handler added but not activated |
| Safeguarding | Modal displayed success without sending | Calls protected report endpoint; confirms delivery or shows error |
| API deployment | Existing Vite production returned 404 for /api/health and mentor routes | Preview Vercel serverless handlers created; health returned 200, chat / consultation responded 405 on GET; newest build still not production-verified |
| New multi-learner access | None: one browser-local profile, no account isolation | Not falsely enabled; institutional tenants, RBAC, consent, data retention and audits remain blockers |
| Public sale / signup | No public licensing sales | No prices, payment, open registration or new domain |

## Regression evidence and limits

- Static `scripts/ai001-regression.mjs`: **12/12 passed** on a preview build before shared-helper replacement; tests confirm original five sprints, mentor identities, career catalogue, learning routes, progress key, export completeness, scoring values and no fabricated contact successes.
- Vercel `tsc --noEmit` passed on the same preview build.
- Live production initial baseline `/api/health` and `/api/mentor/chat`: 404 (confirmed). The new preview health was 200; chat and consultation GETs were 405 on one intermediate build, indicating real route handlers.
- Later preview builds failed temporarily after helper conversion because the test script still referenced a deleted .ts helper. Test path corrected in commit `4528fd1f`, but latest commit has not been independently deployed and tested. **Do not declare serverless functions production-ready.**
- NOT tested: POST with actual Gemini, learner device browser tests, screenshot uploads, AI mentorship pedagogy, role isolation, institutional access, provider rate limit durability, legal compliance, automated sync between independent GitHub identities.
- Current plan has no reliable distributed quota enforcement: server limits request size and requires a private access code, but this is not multi-tenant identity, a durable rate limiter or a paid-tier cost cap.
- Original learner progress exists in a student's localStorage and is not accessible through GitHub/Vercel. **Take a real-device JSON export and verify import before any data migration or reset.**
- The original AI Studio source account is not directly editable via the user's connected mirror credentials. Upstream updates must merge conflict-free or be manually reviewed.

## Day-0 readiness: NOT MET
** blockers:** proper production backend rollout and POST tests; administrator-provided access code; verified private email sender if consultation/safeguarding intake is enabled; true multi-learner authentication and tenant isolation; validated and auditable tutoring assessment rubrics; user-device data export and restoration; accessibility/browser regression tests; institutional privacy safeguards; published factual review of salary statements.

## Next milestone
1. Finish one successful, tested preview deployment from the feature branch, then merge through a reviewed PR.
2. Test five original labs, all 5 sprint submissions, progress export/import and graduation on actual browser/mobile.
3. Establish secure per-learner storage and authorization before multi-learner beta.
4. Benchmark AI mentor and coding review accuracy with qualified educators; impose durable quota and spending limit.
5. Produce anonymized investor demonstrations only after privacy review.

**PMO restriction:** No customer launch, open registration, payments, public pricing, personal names/addresses or new paid services until the required clearances and gates are met.
