@echo off
title Vercel - Clear global config and retry
cd /d "%~dp0"

set VERCEL_GLOBAL=%APPDATA%\Roaming\xdg.data\com.vercel.cli
set VERCEL_BACKUP=%APPDATA%\Roaming\xdg.data\com.vercel.cli.backup

echo Clearing Vercel CLI global config (you may need to login again)...
if exist "%VERCEL_GLOBAL%" (
  if exist "%VERCEL_BACKUP%" rd /s /q "%VERCEL_BACKUP%"
  ren "%VERCEL_GLOBAL%" "com.vercel.cli.backup"
  echo [OK] Config backed up and cleared.
) else (
  echo [i] No global config folder found.
)

echo.
echo Now run: npx vercel link
echo If asked, login again with: npx vercel login
echo Then: npx vercel --yes
echo.
pause
