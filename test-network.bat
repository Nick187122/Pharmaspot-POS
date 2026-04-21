@echo off
echo =======================================
echo      PharmaSpot Network Test
echo =======================================
echo.

set /p TEST_IP="Enter PharmaSpot server IP to test (or press Enter for localhost): "
if "%TEST_IP%"=="" set TEST_IP=localhost

set TEST_PORT=8080

echo.
echo Testing connectivity to %TEST_IP%:%TEST_PORT%
echo.

echo 1. Testing ping...
ping -n 4 %TEST_IP%

echo.
echo 2. Testing port connectivity...
powershell -Command "Test-NetConnection -ComputerName '%TEST_IP%' -Port %TEST_PORT% -InformationLevel Detailed"

echo.
echo 3. Testing HTTP response...
powershell -Command "try { $response = Invoke-WebRequest 'http://%TEST_IP%:%TEST_PORT%' -TimeoutSec 10; Write-Host 'SUCCESS: Server responded with status:' $response.StatusCode; Write-Host 'Response:' $response.Content } catch { Write-Host 'ERROR: Could not connect to server -' $_.Exception.Message }"

echo.
echo 4. Checking local firewall rules...
netsh advfirewall firewall show rule name="PharmaSpot Server" | findstr /C:"Rule Name" /C:"Enabled" /C:"Direction" /C:"Profiles" /C:"LocalPort"

echo.
echo Network test complete!
echo.
echo If tests fail:
echo - Ensure PharmaSpot server is running
echo - Check firewall configuration
echo - Verify IP address is correct
echo - Try running configure-firewall.bat as Administrator

pause