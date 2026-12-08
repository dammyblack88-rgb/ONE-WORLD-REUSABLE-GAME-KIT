@echo off
cd /d "%~dp0"
echo Building or refreshing the global country and administrative-area catalog...
py -3 tools\build_global.py --catalog
if errorlevel 1 pause
