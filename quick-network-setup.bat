@echo off
echo ========================================
echo    PharmaSpot Quick Network Setup
echo ========================================
echo.
echo This script will:
echo 1. Configure Windows Firewall
echo 2. Start PharmaSpot in Network Mode
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ⚠️  This script should be run as Administrator for best results.
    echo Right-click and select "Run as administrator"
    echo.
    echo Continuing anyway... (firewall configuration may fail)
    timeout /t 3
) else (
    echo ✅ Running as Administrator - configuring firewall...
    
    REM Configure firewall
    netsh advfirewall firewall add rule name="PharmaSpot Server" dir=in action=allow protocol=TCP localport=8080 profile=any >nul 2>&1
    netsh advfirewall firewall add rule name="PharmaSpot Alt Ports" dir=in action=allow protocol=TCP localport=8081,3001,3002,5000,8000,9000 profile=any >nul 2>&1
    
    echo ✅ Firewall configured for PharmaSpot ports
    echo.
)

echo 🚀 Starting PharmaSpot Network Server...
echo.

set PHARMASPOT_MODE=network
set PHARMASPOT_PORT=8080

npm run start

pause