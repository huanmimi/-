@echo off
cd /d "%~dp0"
echo.
echo ========================================
echo   Starting local server...
echo ========================================
echo.

where npx >nul 2>&1
if errorlevel 1 goto try_python
echo Using npx serve. Opening browser in 3 sec...
start "Lucky-Server" cmd /k "npx serve -l 3000"
timeout /t 3 /nobreak >nul
start http://localhost:3000
echo.
echo Server: http://localhost:3000
echo Close the server window to stop.
pause
goto end

:try_python
where python >nul 2>&1
if errorlevel 1 goto no_tools
echo Using Python. Opening browser in 3 sec...
start "Lucky-Server" cmd /k "python -m http.server 8080"
timeout /t 3 /nobreak >nul
start http://localhost:8080
echo.
echo Server: http://localhost:8080
echo Close the server window to stop.
pause
goto end

:no_tools
echo Node.js and Python not found.
echo Install Node.js from https://nodejs.org/ then run this again.
echo Or open terminal here and run: npx serve
pause

:end
