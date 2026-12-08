@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 tools\build_nigeria.py --boundaries-only
) else (
  python tools\build_nigeria.py --boundaries-only
)
pause
