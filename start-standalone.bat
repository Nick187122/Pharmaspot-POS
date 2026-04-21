@echo off
echo =====================================
echo    PharmaSpot - Standalone Mode
echo =====================================
echo.
echo Starting PharmaSpot in standalone mode...
echo This mode runs on localhost only.
echo.

set PHARMASPOT_MODE=standalone
set PHARMASPOT_PORT=3000

echo Mode: Standalone
echo Port: %PHARMASPOT_PORT%
echo Access: localhost:%PHARMASPOT_PORT%
echo.

npm run start

pause