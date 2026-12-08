$ErrorActionPreference = "Stop"

function Stop-WithMessage([string]$Message) {
    Write-Host ""
    Write-Host $Message -ForegroundColor Yellow
    Read-Host "Press Enter to close"
    exit 1
}

Write-Host "ONE WORLD LOCAL CODING AGENT" -ForegroundColor Cyan
Write-Host "OpenCode + Ollama, running locally. No paid API or cloud calls are configured."
Write-Host ""

foreach ($tool in @("git", "ollama", "opencode")) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        Stop-WithMessage "$tool is not installed or is not on PATH."
    }
}

$root = (& git rev-parse --show-toplevel 2>$null)
if (-not $root) { Stop-WithMessage "Open PowerShell inside a cloned ONE WORLD kit repository." }
Set-Location $root

$origin = (& git remote get-url origin 2>$null)
if (-not $origin -or $origin -notmatch "ONE-WORLD-REUSABLE-GAME-KIT") {
    Stop-WithMessage "Git origin is missing or does not point to ONE-WORLD-REUSABLE-GAME-KIT. Check the remote first."
}

$status = @(& git status --porcelain)
if ($status.Count -gt 0) {
    Write-Host "Your working folder already has changes. Nothing will be overwritten." -ForegroundColor Yellow
    $status | ForEach-Object { Write-Host $_ }
    Stop-WithMessage "Commit or safely back up these changes first, then run the launcher again."
}

$model = "qwen2.5-coder:7b"
$models = (& ollama list 2>$null) -join "`n"
if ($models -notmatch [regex]::Escape($model)) {
    if ($models -match [regex]::Escape("qwen2.5-coder:1.5b")) {
        Stop-WithMessage "The configured 7B model is not installed. Your 1.5B model is present; change the model in opencode.json to ollama/qwen2.5-coder:1.5b before running."
    }
    Stop-WithMessage "qwen2.5-coder:7b is not installed. No model was downloaded. Install it only if you approve the disk usage."
}

$branch = "agent/local-" + (Get-Date -Format "yyyyMMdd-HHmmss")
& git switch -c $branch
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Could not create a safe working branch." }

Write-Host ""
Write-Host "Starting OpenCode on branch $branch" -ForegroundColor Green
Write-Host "Work only in this repository. The main-game integration lock remains active."
Write-Host "Exit OpenCode when finished to run checks and review changes."
Write-Host ""
& opencode
$agentExit = $LASTEXITCODE

Write-Host ""
Write-Host "AGENT SESSION ENDED (exit code: $agentExit)" -ForegroundColor Cyan

if (Test-Path "package.json") {
    $pkg = Get-Content "package.json" -Raw | ConvertFrom-Json
    if ($pkg.scripts -and $pkg.scripts.test) {
        Write-Host "Running npm test..."
        & npm test
        if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Tests failed. No commit or push was made." }
    }
}

& git diff --check
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Git diff check failed. No commit or push was made." }

Write-Host ""
Write-Host "Changed files:"
& git status --short
Write-Host ""
Write-Host "Diff summary:"
& git diff --stat

$confirmCommit = Read-Host "After reviewing the changes and test results, type COMMIT"
if ($confirmCommit -cne "COMMIT") {
    Write-Host "No commit made. Your work remains on branch $branch." -ForegroundColor Yellow
    exit 0
}

& git add -A
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Git staging failed." }

Write-Host "Staged changes:"
& git status --short
$confirmFinal = Read-Host "Type YES to create the Git commit"
if ($confirmFinal -cne "YES") {
    & git reset
    Write-Host "Commit cancelled. Changes remain unstaged on branch $branch."
    exit 0
}

$message = Read-Host "Commit message (Enter for 'ONE WORLD local agent changes')"
if ([string]::IsNullOrWhiteSpace($message)) { $message = "ONE WORLD local agent changes" }
& git commit -m $message
if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Commit failed. Check your Git name/email configuration." }

$confirmPush = Read-Host "Type PUSH to send this branch to GitHub"
if ($confirmPush -ceq "PUSH") {
    & git push -u origin $branch
    if ($LASTEXITCODE -ne 0) { Stop-WithMessage "Commit exists locally, but GitHub push failed. Check authentication and retry git push." }
    Write-Host "Pushed branch $branch to GitHub." -ForegroundColor Green
} else {
    Write-Host "Commit saved locally. It was not pushed." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Done. Main branch and the separate playable game were not modified." -ForegroundColor Green
