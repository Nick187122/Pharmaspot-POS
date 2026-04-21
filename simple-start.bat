@echo off
echo ====================================
echo     PharmaSpot Simple Startup
echo ====================================
echo.
echo This will start PharmaSpot in the simplest way possible.
echo.

REM Clear any previous environment variables
set PHARMASPOT_MODE=
set PHARMASPOT_PORT=
set NODE_ENV=

REM Kill any previous instances
echo Stopping any running PharmaSpot...
taskkill /f /im electron.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo Starting PharmaSpot...
echo.

npm run start

pause