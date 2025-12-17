Prepare and push this project to GitHub (PowerShell script helper)

This file contains instructions and a PowerShell script you can run to create a GitHub repository under your account `Romansir-nde`, push the current project, and connect it to Vercel later.

Prerequisites
- Git installed and available on PATH
- GitHub CLI (`gh`) installed and authenticated (run `gh auth login` and choose your account)

Quick steps (explain what will happen)
1. Initialize git if not already initialized.
2. Create a remote GitHub repo named `boni-care-auto-main` under your account `Romansir-nde`.
3. Push the `main` branch to GitHub.

PowerShell helper script
- Save and run the script below from the project root (`c:\bonicare system\boni-care-auto-main`).
- The script will prompt before creating the remote repo and before pushing.

```powershell
# Run from project root
# Usage: ./scripts/create_github_repo.ps1
param(
  [string]$GitHubUser = 'Romansir-nde',
  [string]$RepoName = 'boni-care-auto-main',
  [string]$Visibility = 'public' # or 'private'
)

if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  Write-Error "GitHub CLI 'gh' not found. Install from https://cli.github.com/ and run 'gh auth login' first."; exit 1
}

if (-not (Test-Path .git)) {
  git init
  git add .
  git commit -m "Initial commit - prepare for GitHub"
} else {
  Write-Host ".git already exists — skipping init and initial commit if any."
}

$confirm = Read-Host "Create repo '$GitHubUser/$RepoName' on GitHub and push? (y/n)"
if ($confirm -ne 'y') { Write-Host 'Aborting.'; exit }

# Create repo using gh
gh repo create "$GitHubUser/$RepoName" --$Visibility --source=. --remote=origin --push

Write-Host "Repository created and pushed. Next: connect to Vercel or open https://github.com/$GitHubUser/$RepoName"
```

Manual commands (if you prefer step-by-step)
```powershell
cd "C:\bonicare system\boni-care-auto-main"
# initialize git and commit if needed
git init
git add .
git commit -m "Initial commit - Boni Care Auto"
# create remote using GitHub CLI
gh repo create Romansir-nde/boni-care-auto-main --public --source=. --remote=origin --push
# or if you created repo on github.com you can add remote manually:
# git remote add origin https://github.com/Romansir-nde/boni-care-auto-main.git
# git branch -M main
git push -u origin main
```

After pushing
- Go to Vercel and import the repo to deploy. See `README_VERCEL.md` for steps.

Security note
- Do not commit secrets. The `supabase` client uses environment variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` which you will set in Vercel.
