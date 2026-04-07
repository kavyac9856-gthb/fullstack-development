@echo off
echo Starting Personal Portfolio Application...
echo.

echo Starting Backend Server (Port 5004)...
cd /d "%~dp0backend"
set PORT=5004
start "Backend Server" cmd /k "node server-mock.js"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server (Port 3004)...
cd /d "%~dp0frontend"
set PORT=3004
start "Frontend Server" cmd /k "npm start"

echo.
echo ========================================
echo Portfolio Application Starting...
echo ========================================
echo Frontend: http://localhost:3004
echo Backend API: http://localhost:5004
echo API Health: http://localhost:5004/api/health
echo.
echo Admin Panel: http://localhost:3004/admin
echo Default Admin: admin@example.com / admin123
echo ========================================
echo.
echo Press any key to exit...
pause >nul
