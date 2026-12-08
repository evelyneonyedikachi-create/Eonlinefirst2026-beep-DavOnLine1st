# Private Google Sheets synchronization — final configuration

**Spreadsheet:** Open the private progress spreadsheet in the connected Google Drive account. Do not copy its identifier into a public repository.

1. Open the spreadsheet (keep it private). Choose **Extensions → Apps Script**.
2. Replace the sample `Code.gs` with `google-apps-script/Code.gs` from this repository's `academy` folder.
3. In Apps Script **Project Settings → Script Properties**, set `SPREADSHEET_ID` to your private Sheet ID and `SYNC_SHARED_SECRET` to a new long random secret (at least 24 characters). Keep both values private.
4. **Deploy → New deployment → Web app**. Choose **Execute as: Me** and **Who has access: Anyone**, then authorize the script. Copy the generated `/exec` web-app URL.
5. In **Vercel → david-deutsch-schreibakademie → Settings → Environment Variables** configure:
   - `SHEETS_WEBAPP_URL` = the Apps Script web-app /exec URL
   - `SHEETS_SYNC_SECRET` = the same secret as Script Properties
   - `STUDENT_SYNC_CODE` = a separate long private learner pairing code for David's phone and laptop
   - `PARENT_VIEW_CODE` = a different private code for your parent dashboard
6. Set all four variables for **Production** and redeploy the Academy.
7. On David's two devices, open the Academy and use **Geräte verbinden** to enter the student code once on each. Do not share the student code with anyone else.
8. Open **Elternansicht** and enter the parent code to read the synced progress from any browser.

**Important security design:** The browser never receives the Sheet ID, Apps Script secret, or server credentials. Vercel validates device codes, connects to Apps Script server-to-server, and the Apps Script validates its secret before writing to the private Sheet. There are no public Google Sheet sharing links or anonymous read APIs.

Existing browser progress is retained and merged into the first sync, rather than overwritten. Scans and audio files are not synced.

**Parent monitoring:** Use the private **Elternansicht** with `PARENT_VIEW_CODE`. The old manual email-report button and Resend endpoint have been removed; no Resend variables are required.
