@echo off
echo ========================================
echo    PharmaSpot - VPN Server Mode
echo ========================================
echo.
echo Starting PharmaSpot for VPN access...
echo This allows access over VPN connections.
echo.

set /p VPN_IP="Enter your VPN server IP (or press Enter for auto-detect): "
if "%VPN_IP%"=="" (
    set PHARMASPOT_MODE=network
) else (
    set PHARMASPOT_MODE=vpn
    set PHARMASPOT_VPN_IP=%VPN_IP%
    echo VPN IP set to: %VPN_IP%
)

set PHARMASPOT_PORT=3000

echo Mode: VPN Server
echo Port: %PHARMASPOT_PORT%
echo.
echo IMPORTANT: 
echo 1. Configure your VPN server to forward port %PHARMASPOT_PORT%
echo 2. Make sure Windows Firewall allows port %PHARMASPOT_PORT%
echo 3. VPN clients can access at: http://VPN_SERVER_IP:%PHARMASPOT_PORT%
echo.

echo Starting server...
npm run start

pause