@echo off
title Vercel - Clear link and deploy
cd /d "%~dp0"

echo Step 1: Remove .vercel from Desktop (parent folder)...
cd ..
if exist ".vercel" (
  rd /s /q ".vercel"
  echo [OK] Removed .vercel from Desktop.
) else (
  echo [i] No .vercel on Desktop.
)
cd "%~dp0"
echo.

echo Step 2: Remove .vercel from this project folder...
if exist ".vercel" (
  rd /s /q ".vercel"
  echo [OK] Removed .vercel from project.
) else (
  echo [i] No .vercel in project.
)
echo.

echo Step 3: Run vercel link (choose NEW project, name: lucky-english)...
call npx vercel link

echo.
echo Step 4: Deploy...
call npx vercel --yes

echo.
pause
