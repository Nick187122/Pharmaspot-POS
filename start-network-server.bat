@echo off
echo ========================================
echo    PharmaSpot - Network Server Mode
echo ========================================
echo.
echo Starting PharmaSpot Network Server...
echo This will make PharmaSpot accessible to other computers on the network.
echo.

set PHARMASPOT_MODE=network
set PHARMASPOT_PORT=8080

echo Mode: Network Server
echo Port: %PHARMASPOT_PORT%
echo.
echo IMPORTANT: Make sure Windows Firewall allows port %PHARMASPOT_PORT%
echo Other computers can access PharmaSpot at: http://YOUR_IP:%PHARMASPOT_PORT%
echo.
echo Note: If port 8080 fails, the server will automatically try alternative ports.
echo.

echo Starting server...
npm run start

pause