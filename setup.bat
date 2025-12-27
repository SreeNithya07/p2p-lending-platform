@echo off
REM P2P Lending Platform - Quick Start Script for Windows

echo.
echo ===================================
echo P2P Lending Platform - Setup
echo ===================================
echo.

REM Check if we're in the right directory
if not exist "package.json" (
    echo Error: package.json not found. Please run this script from the project root.
    pause
    exit /b 1
)

echo [1] Installing dependencies...
call cd backend && call npm install
call cd ..\frontend && call npm install
call cd ..\mobile && call npm install
call cd ..

echo.
echo [2] Setup complete!
echo.
echo Available commands:
echo   npm run backend    - Start Node.js backend on port 5000
echo   npm run frontend   - Start React web app on port 3000
echo   npm run mobile     - Start React Native mobile
echo.
echo To get started:
echo   1. Ensure MongoDB is running
echo   2. Copy backend\.env.example to backend\.env
echo   3. Copy frontend\.env.example to frontend\.env
echo   4. In three separate terminals, run:
echo      - npm run backend
echo      - npm run frontend
echo      - npm run mobile (optional)
echo.
pause
