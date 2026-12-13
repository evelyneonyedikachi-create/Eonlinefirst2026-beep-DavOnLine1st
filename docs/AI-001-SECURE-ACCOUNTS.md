# AI-001 — Private Learner Accounts & Controlled Rollout
**Stage:** Source-ready only. **DO NOT enable on production until Day-0 security and privacy tests pass.**

## What was preserved
- All five curriculum and sprint datasets, practical labs, mentor personas, portfolio functions, scoring, milestones, learning plans and XP values remain in place.
- Local browser progress stays under the unchanged key `nexus_ai_user_progress_v1`.
- Import/export continues to support legacy data. There is NO automatic local-to-cloud migration and NO reset.
- Existing device screenshot previews stay local; the secure cloud serializer omits binary preview data, keeping project metadata.

## Storage separation
Never use the existing databases belonging to Deutsch Schreibakademie, GrantPulse or JD Playground. Create a dedicated AI Studio database in the existing account **only after confirming it incurs no additional cost and obtaining an actual browser-device backup**. The migration file is `db/migrations/001_ai_studio_private.sql`; it is additive and has NOT been executed.

## Design (disabled behind two flags)
1. Roles: learner, educator, admin. Users are pseudonymous; handle and nickname suffice; no student email, legal name or date of birth required.
2. One-time invite (48h) issued by authorized educators or admins. A guardian/institutional approval attestation is required before inviting a teen, but this prototype checkbox is NOT adequate evidence for an institution.
3. Authentication: salted scrypt passwords; 32-byte random session tokens hashed in the database; HttpOnly Secure SameSite=Strict cookie, 12h session lifetime, CSRF check and same-origin write checks.
4. Database: tenant- and learner-scoped queries; educator receives only explicitly assigned learners, with aggregated progress, never raw submission text. Admin sees one organisation.
5. Saving: optimistic `baseVersion` conflict check, explicit JSON export and user confirmation. A newer server record is not silently overwritten.
6. No public sign-up, student directory, pricing, paid accounts or external notifications.
7. Gemini: no request without a genuine authenticated session. SQL-backed per-learner default 6 requests/day and global 35 requests/day; max 900 generated tokens/call; requests are bounded. The provider must ALSO have its own budget alert/hard spending limit before activation.
8. Email: separate verified sender and manual approval required; contact/safeguarding endpoints report delivery only after provider confirmation.
9. Original Express development API is disabled because it previously logged user details and falsely indicated message delivery. Original source was retained for audit.

## Required environment settings (do not enter secrets in chat)
| Name | Location | Purpose |
| --- | --- | --- |
| `AI001_DATABASE_URL` | Vercel server secret | Dedicated AI Studio Neon PostgreSQL only |
| `AI001_AUTH_PEPPER` | Vercel server secret | Random secret of 32+ characters |
| `AI001_ACCOUNTS_ACTIVE` | Vercel server | Keep `false` until security-approved |
| `VITE_AI001_PRIVATE_ACCOUNTS` | Frontend build | Keep `false` until preview testing |
| `GEMINI_API_KEY` | Vercel server secret | Existing model provider key |
| `GEMINI_MODEL` | Vercel server | Known available Gemini API ID, verify against account/model list |
| `AI001_PER_USER_DAILY_AI_LIMIT` | Vercel server | Default 6, maximum 25 |
| `AI001_GLOBAL_DAILY_AI_LIMIT` | Vercel server | Default 35, maximum 300 |

Never prefix secrets with VITE_. Never store database URLs or API keys in GitHub or browser storage. The new open-source library dependency is `@neondatabase/serverless` v1.2.2 (verify package lock before release).

## Controlled operator bootstrap
With a dedicated blank database and a proven working restore point, apply the migration once and locally execute:
`AI001_BOOTSTRAP_CONFIRM=dedicated-ai-studio-database-only node scripts/ai001-bootstrap-admin.mjs`

Required local environment: `AI001_DATABASE_URL`, `AI001_AUTH_PEPPER`, `AI001_ORG_CODE`, `AI001_ADMIN_HANDLE`, `AI001_ADMIN_DISPLAY_NAME`, `AI001_ADMIN_PASSWORD`. This script will not replace any existing admin handle.

## Acceptance tests STILL REQUIRED
- Separate two organisations and at least three test pseudonyms, confirm cross-tenant access blocked.
- Verify invite reuse, expired invite, wrong password, CSRF, invalid Origin, brute force limits, cookie flags and logout.
- Verify device A/B restore, version collision and preservation of old screenshots and browser data.
- Run all five sprint labs and submissions including repeat submission XP; confirm graduation and portfolio.
- Validate teacher summaries with explicit learner assignments; attempt access to unassigned learner.
- Run AI tool calls with actual enabled Gemini account under global and per-learner caps; verify provider spending guardrails.
- Test consultation/safeguarding real mail end-to-end before advertising service delivery.
- Independent minor-consent process, privacy notice/retention periods, data subject access/deletion process, vulnerability review and EU hosting/privacy agreement.
- Accessibility, mobile/tablet, browser, recovery and actual GitHub/Vercel preview CI tests.

**Current limitations:** No active multi-learner database or domain-facing session test; no confirmed Vercel deployed build; application query scoping does not replace database-level RLS for institutional hardening; no genuine parent-consent evidence or automated server data export/deletion route; learner XP remains self-reported rather than externally verified. Do not sell or license while these remain unresolved.

## Regulatory references for legal review
- GDPR data protection for children: https://commission.europa.eu/law/law-topic/data-protection/information-business-and-organisations/legal-grounds-processing-data/are-there-any-specific-safeguards-data-about-children_en
- GDPR official text: https://eur-lex.europa.eu/eli/reg/2016/679/oj
- Neon HTTP serverless client: https://github.com/neondatabase/serverless

**Product classification:** Private not-for-profit educational initiative, pre-commercialisation. No public price, sign-up or payment functionality.
