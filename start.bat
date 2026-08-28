@echo off
echo ==========================================
echo  Sara AI Receptionist — Setup & Launch
echo ==========================================
echo.

cd /d "%~dp0"

echo [1/2] Installing dependencies...
call npm install
if %ERRORLEVEL% neq 0 (
    echo.
    echo ERROR: npm install failed. Make sure Node.js is installed.
    echo Download from: https://nodejs.org
    pause
    exit /b 1
)

echo.
echo [2/2] Starting development server...
echo.
echo  App will be available at: http://localhost:3000
echo  Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
