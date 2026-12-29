# Waitlist to Google Sheets

One-time setup.

1. Create a Google Sheet. Put `Email`, `Joined`, `Robot and task`, `Signed up with` in A1 to D1.
2. In the sheet: Extensions > Apps Script. Replace the code with:

   ```js
   /** @OnlyCurrentDoc */
   const KEY = "PASTE-A-LONG-RANDOM-STRING";

   function doPost(e) {
     const email = String(e.parameter.email || "");
     if (e.parameter.key !== KEY) return reply(false);
     if (email.length > 254 || !/^[^=+\-@\s]/.test(email)) return reply(false);
     const lock = LockService.getScriptLock();
     lock.waitLock(5000);
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
     const known = sheet.getRange("A:A").createTextFinder(email).matchEntireCell(true).findNext();
     if (!known) sheet.appendRow([email, new Date(), text(e.parameter.robot), text(e.parameter.source)]);
     lock.releaseLock();
     return reply(true);
   }

   // A leading apostrophe makes the sheet treat the value as text, never as a formula.
   function text(value) {
     const s = String(value || "").slice(0, 500);
     return /^[=+\-@]/.test(s) ? "'" + s : s;
   }

   function reply(ok) {
     return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(ContentService.MimeType.JSON);
   }
   ```

   Replace `PASTE-A-LONG-RANDOM-STRING` with the output of `openssl rand -hex 32`.

3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**. Copy the `/exec` URL.
4. Set it as `WAITLIST_SHEET_URL`, and the random string as `WAITLIST_SHEET_KEY`, in `.env.local` for local runs, and in Vercel (Project > Settings > Environment Variables). Redeploy.

## Why "Anyone"

The website's server has no Google sign-in, so the script must accept requests without one. This does not share the sheet. A caller cannot read, edit or delete anything; the script only appends an email, and only when the key matches. `@OnlyCurrentDoc` limits the script to this one sheet.

Keep the URL and key private. If either leaks, change the key and deploy a new version.

# Continue with Google

The button appears only when `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set. No client secret is needed.

1. Open https://console.cloud.google.com, create or pick a project.
2. Google Auth Platform > Branding: fill in app name and support email. Audience: **External**, then **Publish app** (otherwise only test users can sign in).
3. Clients > Create client > **Web application**. Authorised JavaScript origins: `https://homarorobotics.com`, `https://www.homarorobotics.com`, `http://localhost`, `http://localhost:3000`. Leave redirect URIs empty.
4. Copy the client ID (ends in `.apps.googleusercontent.com`) to `NEXT_PUBLIC_GOOGLE_CLIENT_ID` in `.env.local` and Vercel, then rebuild. It is public, not a secret.

Vercel preview addresses are not in the list above, so the Google button won't work there unless you add that address too.
