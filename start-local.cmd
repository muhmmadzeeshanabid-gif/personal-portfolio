@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 start "" "%~dp0Zeeshan-Portfolio-V23.html"
 exit /b
)
node local.cjs
pause
