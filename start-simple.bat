@echo off
cd /d "%~dp0"
echo.
echo Starting server. Open browser: http://localhost:3000
echo.
npx serve -l 3000
pause
