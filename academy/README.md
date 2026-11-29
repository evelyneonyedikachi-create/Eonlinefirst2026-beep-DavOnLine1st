# Deutsch Schreibakademie — standalone learning app

A light, distraction-free German writing workspace for Austrian Oberstufe.

## Where it lives
- GitHub branch: `david-deutsch-akademie`
- Application root: `academy/`
- Existing OnlineFirst AI Studio `main` remains untouched.
- **Important:** The existing mirror workflow synchronises `main` only. Do not merge this branch into that branch: the AI Studio mirror could overwrite the work.

## Features
- Four-session weekly writing plan (Monday grammar, Tuesday Leserbrief, Thursday Erörterung, Saturday simulation).
- Thirteen targeted grammar topics with a practice question.
- German writing assignments grounded in the supplied topics (without invented book quotations).
- Forty-minute hand-writing timer using a saved deadline that survives refresh.
- Local browser progress and JSON export/import.
- PDF/JPG/PNG scan selection and server-side AI handwriting transcription.
- AI guided corrective feedback; students attempt corrections before revealing examples.

## Deployment on Vercel
Create a **separate Vercel project** for this application. Set the Root Directory to `academy`; use the project branch `david-deutsch-akademie` as the production source. This requires configuring the branch in the project's Git settings: do not link an unrelated production project to `main`.

Framework preset: Other; no build command needed. Static `index.html` serves the interface. The `api/analyze.js` file runs as a Vercel Function.

For AI analysis, add a server-only environment variable:
- `GEMINI_API_KEY`: valid Gemini API key (never commit to GitHub).
- Optional `GEMINI_MODEL`: defaults to `gemini-2.5-flash`.

Without the key, the lesson, timer, offline writing and local progress work, while the analysis endpoint correctly returns a configuration error. It must never claim a scan was evaluated when it was not.

## Privacy notes
- Browser progress is saved using localStorage and can be exported or deleted.
- Scan files are not saved in localStorage and are sent only when the learner clicks Analyze.
- When analysis is requested, scans/text are transmitted to Google's Gemini API through the Vercel server function. Provider data handling and retention depend on the deployed API account and its terms.
- Remove names and sensitive personal details from scanned work before sending.
- No app-side database or email delivery is configured.
- This is a study aid, not an official assessment or a professional grading service.

## Test before release
1. Open the lesson, practise an answer, refresh and verify progress persists.
2. Start the timer; refresh and verify it continues.
3. Select and preview the scan names, test the backend in an environment with an API key.
4. Verify transcription accuracy and uncertain words on real handwritten pages.
5. Check feedback shows hints before solutions.
6. Verify export/import and deletion.
7. Test the mobile layout and school-content accuracy.

## Current limitations
The grammar feedback provides sample answers and simple practice tracking, not a comprehensive grammar scoring engine. The AI endpoint has not been end-to-end tested with a configured key or real scans in this branch. Assessments may contain mistakes and should be checked by a teacher.
