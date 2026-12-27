# Job desk
1. On Naukri and Indeed, create email job alerts to your Gmail.
2. Create a Neon (Postgres) database and run `schema.sql` in its SQL editor.
3. Google Cloud: enable the Gmail API, create an OAuth client (Web), and add
   `https://developers.google.com/oauthplayground` as a redirect URI.
   In OAuth Playground (gear icon: use your own credentials), authorize
   `https://www.googleapis.com/auth/gmail.readonly` and copy the refresh token.
   Publish the OAuth app to "In production", or the token expires after 7 days.
4. Push this folder to a **private** GitHub repo and import it in Vercel.
5. Add the variables from `.env.example` in Vercel, then redeploy.
6. Test: `curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://YOUR-APP.vercel.app/api/cron`

The dashboard accepts any username with your DASHBOARD_PASSWORD.
The cron runs daily at 02:30 UTC (8:00 IST); each run reads up to 5 new emails.
