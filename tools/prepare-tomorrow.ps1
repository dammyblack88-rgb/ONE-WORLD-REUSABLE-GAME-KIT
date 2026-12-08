$ErrorActionPreference = "Stop"

$source = "C:\OneWorldGame"
$donor = "C:\OneWorldGame-DonorKit"
$backupRoot = "C:\OneWorldGame_Backups"
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backup = Join-Path $backupRoot "OneWorldGame_$timestamp"

Write-Host "ONE WORLD SAFE TOMORROW PREPARATION" -ForegroundColor Cyan
Write-Host "Original project: $source"
Write-Host "Backup destination: $backup"
Write-Host "Donor clone destination: $donor"
Write-Host ""

if (!(Test-Path -LiteralPath $source -PathType Container)) {
  throw "Original project not found at $source. Stop; do not guess another folder."
}
if (!(Get-Command git -ErrorAction SilentlyContinue)) {
  throw "Git is not installed or not on PATH. Install/repair Git before running this script."
}
if (Test-Path -LiteralPath $backup) {
  throw "Backup destination already exists. Stop rather than overwrite it."
}

Write-Host "Measuring original project..." -ForegroundColor Yellow
$files = Get-ChildItem -LiteralPath $source -File -Recurse -Force -ErrorAction Stop
$sourceBytes = ($files | Measure-Object -Property Length -Sum).Sum
$sourceCount = $files.Count
$drive = [System.IO.DriveInfo]::new("C:\")
$requiredBytes = [int64]($sourceBytes * 1.15) + 536870912
if ($drive.AvailableFreeSpace -lt $requiredBytes) {
  throw ("Not enough free C: space for a safe full backup. Need about {0:N2} GB; available {1:N2} GB." -f ($requiredBytes/1GB), ($drive.AvailableFreeSpace/1GB))
}

New-Item -ItemType Directory -Path $backupRoot -Force | Out-Null
New-Item -ItemType Directory -Path $backup -Force | Out-Null
Write-Host "Copying full original project. Nothing in the source will be changed..." -ForegroundColor Yellow
& robocopy $source $backup /E /COPY:DAT /DCOPY:DAT /R:1 /W:1 /XJ
$copyCode = $LASTEXITCODE
if ($copyCode -ge 8) {
  throw "Robocopy reported a backup error (exit code $copyCode). Keep the original untouched and inspect the backup before proceeding."
}

$backupFiles = Get-ChildItem -LiteralPath $backup -File -Recurse -Force -ErrorAction Stop
$backupBytes = ($backupFiles | Measure-Object -Property Length -Sum).Sum
if ($backupFiles.Count -ne $sourceCount -or $backupBytes -ne $sourceBytes) {
  throw ("Backup verification mismatch. Original: {0} files / {1:N0} bytes. Backup: {2} files / {3:N0} bytes. Do not integrate until reconciled." -f $sourceCount,$sourceBytes,$backupFiles.Count,$backupBytes)
}

Write-Host ""
Write-Host "BACKUP VERIFIED" -ForegroundColor Green
Write-Host ("Files: {0} | Bytes: {1:N0}" -f $backupFiles.Count,$backupBytes)
Write-Host "Backup: $backup"

if (Test-Path -LiteralPath $donor) {
  Write-Host ""
  Write-Host "Donor folder already exists. It was NOT changed or updated:" -ForegroundColor Yellow
  Write-Host $donor
} else {
  Write-Host ""
  Write-Host "Cloning the donor kit into a separate folder..." -ForegroundColor Yellow
  git clone --branch factory-foundation --single-branch https://github.com/dammyblack88-rgb/ONE-WORLD-REUSABLE-GAME-KIT.git $donor
  if ($LASTEXITCODE -ne 0) {
    throw "Donor clone failed. The verified original backup remains available at $backup."
  }
}

Write-Host ""
Write-Host "SAFE PREPARATION COMPLETE" -ForegroundColor Green
Write-Host "Original project was not edited."
Write-Host "Verified backup: $backup"
Write-Host "Donor kit: $donor"
Write-Host "NEXT: Open both folders separately. Read docs/TOMORROW_START_HERE_STATUS_AND_PLAN.md and follow the Copilot integration prompt. Do not copy the donor game/main.js over the original."
