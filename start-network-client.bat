@echo off
echo ========================================
echo    PharmaSpot - Network Client Mode
echo ========================================
echo.

set /p SERVER_IP="Enter the PharmaSpot server IP address: "
if "%SERVER_IP%"=="" (
    echo Error: Server IP is required!
    pause
    exit /b 1
)

set PHARMASPOT_MODE=network
set PHARMASPOT_SERVER_IP=%SERVER_IP%

echo.
echo Connecting to PharmaSpot server at: %SERVER_IP%
echo Mode: Network Client
echo.

echo Starting PharmaSpot client...

REM Create a temporary configuration for this client session
echo module.exports = { serverIP: '%SERVER_IP%', app: 'Network Point of Sale Terminal' }; > temp-client-config.js

npm run start

REM Clean up temporary config
if exist temp-client-config.js del temp-client-config.js

pause