@echo off
title Vercel Deploy
cd /d "%~dp0"

echo Current folder: %CD%
echo.

if exist ".vercel" (
  rd /s /q ".vercel"
  echo [OK] .vercel removed.
) else (
  echo [i] No .vercel here, continuing.
)

echo.
echo Running: npx vercel --yes
echo.
call npx vercel --yes

echo.
pause
