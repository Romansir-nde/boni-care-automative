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
