Deploying the frontend to Vercel — step-by-step (PowerShell)

This guide shows two straightforward ways to deploy the `boni-care-auto-main` frontend to Vercel: using the Vercel dashboard (recommended) or using the Vercel CLI.

Before you start
- Ensure your project is in a Git repo and pushed to GitHub (or GitLab/Bitbucket). Vercel will connect to it.
- You need two frontend environment variables set in Vercel:
  - `VITE_SUPABASE_URL` — your Supabase project URL (e.g., https://xyz.supabase.co)
  - `VITE_SUPABASE_PUBLISHABLE_KEY` — your Supabase anon/public key

Option A — Deploy via Vercel dashboard (recommended)
1. Push your code to GitHub (instructions below).
2. Open https://vercel.com and sign in (use GitHub to connect if prompted).
3. Click "New Project" → Import Git Repository → select your repo.
4. Vercel will detect Vite. Confirm settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. In Project Settings → Environment Variables, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` for both `Preview` and `Production` environments.
6. Click "Deploy". Vercel will build and provide a public URL.

Option B — Deploy using Vercel CLI
1. Install and log in to Vercel CLI (PowerShell):
```powershell
npm i -g vercel
vercel login
```
2. From your project folder run:
```powershell
vercel --prod
```
3. The CLI will prompt to link the project to a Vercel project. Follow the prompts and set environment variables in the Vercel Dashboard or use the CLI (example below).

Set environment variables using Vercel CLI (optional)
```powershell
vercel env add VITE_SUPABASE_URL production
# paste your SUPABASE_URL when prompted
vercel env add VITE_SUPABASE_PUBLISHABLE_KEY production
# paste the anon key
```
You can also add values for `preview` or `development` environments by replacing `production`.

Push the repo to GitHub (PowerShell)
- If your project is not yet a Git repo, run these commands from the project root:
```powershell
cd "C:\bonicare system\boni-care-auto-main"
# initialize git if needed
git init
git add .
git commit -m "Initial commit - Boni Care Auto"
# Option 1: create a repo using GitHub website and add remote
# Option 2: use GitHub CLI (if installed):
# gh repo create boni-care-auto --public --source=. --push
# If you used the website, add the remote and push
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

Verify and test
- After deployment completes, open the live URL and verify the site loads.
- Submit a booking to test the booking function. Check Supabase function logs for the `send-booking-email` function.

Supabase function & secrets reminder
- The frontend will work, but email sending requires the Supabase function secret `RESEND_API_KEY` to be set in Supabase (not in Vercel). In Supabase Console → Functions → select `send-booking-email` → Secrets/Environment → add `RESEND_API_KEY`.
- Deploy the function using Supabase CLI or the Supabase Console.

Troubleshooting
- Build failures: check Vercel build logs. Ensure `node` and `npm` versions are supported (Vercel selects a recent default). If you need a specific version, set `engines` in `package.json`.
- Environment variables not applied: confirm they are set under `Production` environment in Vercel settings.

Optional helper files added to repo
- `vercel.json` — included to ensure static-build uses `dist` and to provide a fallback route.

If you want, I can:
- Create a GitHub repository for you and push the code (I will need your GitHub username and permission to create the repo, or you can run the `gh repo create` command I provided).
- Run the `vercel --prod` deploy here if you provide Vercel access tokens (not recommended in chat). Instead, I can provide exact commands and interpret errors you paste here.

Next step: tell me whether you want me to:
- `prepare-github` — I will create commit message suggestions and a `README_DEPLOY` if you'd like me to also add GitHub Actions.
- `done` — you will follow the steps and tell me if anything fails.
