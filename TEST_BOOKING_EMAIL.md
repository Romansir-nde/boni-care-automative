How to verify booking notification emails are delivered

This file explains how to check whether booking notifications are actually sent to email and how to run simple tests.

Summary checks (quick)
- Confirm the function has the Resend API key set: open Supabase Console → Functions → select `send-booking-email` → Secrets/Environment and ensure `RESEND_API_KEY` is set.
- Confirm the owner email(s) in the function: in `supabase/functions/send-booking-email/index.ts` look for `ownerEmails` (defaults to `["bonicare520@gmail.com"]`).
- Confirm the function deployed and reachable: Supabase Console → Functions → the function should be listed and healthy.
- Check function logs after a test: Supabase Console → Functions → select function → Logs.

Test 1 — quick curl POST to the deployed function endpoint
- Use this when you have the function URL (Supabase gives a URL per function) or use the Supabase CLI to run locally.
- Replace `FUNCTION_URL` with the actual function URL.

PowerShell (curl style):

```powershell
$body = @{
  name = "Test User"
  email = "test@example.com"
  phone = "0760000000"
  service = "Diagnostics"
  vehicle = "Toyota Test 2020"
  message = "This is a test booking"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "https://FUNCTION_URL" -Headers @{ 'Content-Type' = 'application/json' } -Body $body
```

- Expected result: HTTP 200 and JSON `{"success":true}` (or an error response with `error` field).
- If you get an error message complaining about `Missing RESEND_API_KEY`, set the secret as described below.

Test 2 — use Supabase CLI to run the function locally (recommended for debugging)
- Install Supabase CLI: https://supabase.com/docs/guides/cli
- Serve the function locally with the env var set so you can see logs and responses.

PowerShell example (replace the key):

```powershell
$env:RESEND_API_KEY = "REPLACE_WITH_YOUR_RESEND_KEY"
supabase functions serve send-booking-email --no-verify-jwt
```

- Then POST to `http://localhost:54321/functions/v1/send-booking-email` (or the URL shown by the CLI) using the PowerShell `Invoke-RestMethod` example above (but replace `FUNCTION_URL` with `http://localhost:54321/functions/v1/send-booking-email`).
- Inspect the CLI output for HTTP calls to Resend and any errors.

How to interpret common responses
- `Missing RESEND_API_KEY` (from our recent code change): the function has no API key configured — add it in Supabase function secrets.
- `Failed to send owner email: <...>`: Resend returned an error (400/401/403/4xx) or text body explaining the problem — check the returned message for details. Common causes:
  - Invalid API key (401)
  - Domain not verified for sending to arbitrary recipients (Resend limits unverified domains to account owner addresses)
- Network error while sending owner email: a network or DNS issue when calling Resend; try again or confirm outbound network is allowed.

Where to set `RESEND_API_KEY` in Supabase
- Supabase Console → Functions → select `send-booking-email` → Settings/Secrets → Add secret `RESEND_API_KEY` with value from your Resend account.
- After adding, redeploy or restart the function so it picks up the value.

Optional: send a test from the frontend
- Open the site booking page and submit the form with real contact info.
- Then check Supabase Functions logs for the request and any errors.

If you want me to run the test from here
- I can attempt a test invocation of the function if you provide either:
  - The public function URL (fully-deployed) and a test HTTP key if required, OR
  - The Resend API key so I can run the Supabase CLI locally (not recommended: do not share secrets here in chat). 

If you share logs or the exact error message you see when submitting a booking, paste them here and I will interpret them and give concrete fixes.
