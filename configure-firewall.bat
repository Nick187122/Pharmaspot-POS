@echo off
echo =======================================
echo   PharmaSpot Firewall Configuration
echo =======================================
echo.
echo This script will configure Windows Firewall to allow PharmaSpot network access.
echo You need to run this as Administrator.
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo ERROR: This script must be run as Administrator!
    echo Right-click and select "Run as administrator"
    pause
    exit /b 1
)

echo Configuring Windows Firewall for PharmaSpot...
echo.

REM Add firewall rule for PharmaSpot
netsh advfirewall firewall add rule name="PharmaSpot Server" dir=in action=allow protocol=TCP localport=8080 profile=any

if %errorLevel% equ 0 (
    echo ✅ SUCCESS: Firewall configured successfully!
    echo.
    echo PharmaSpot port 8080 is now allowed through Windows Firewall.
    echo You can now start PharmaSpot in network mode.
    echo.
) else (
    echo ❌ ERROR: Failed to configure firewall.
    echo Please configure manually through Windows Defender Firewall.
    echo.
)

echo Additional firewall rules (optional):
echo.
netsh advfirewall firewall add rule name="PharmaSpot Server Alt Ports" dir=in action=allow protocol=TCP localport=8080,8081,3001,3002,5000,8000,9000 profile=any
echo Added rules for alternate ports: 8080, 8081, 3001, 3002, 5000, 8000, 9000

echo.
echo Current firewall rules for PharmaSpot:
netsh advfirewall firewall show rule name="PharmaSpot Server"

echo.
echo Configuration complete!
pause