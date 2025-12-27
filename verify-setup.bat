@echo off
REM P2P Lending Platform - Verification Script

color 0A
echo.
echo ================================================================================
echo                  P2P LENDING PLATFORM - SETUP VERIFICATION
echo ================================================================================
echo.

setlocal enabledelayedexpansion

REM Check project root
if not exist "package.json" (
    color 0C
    echo ERROR: package.json not found!
    echo Please run this script from the project root directory.
    pause
    exit /b 1
)

echo [1/6] Checking project structure...
if exist "backend" echo   ✓ backend folder found
if exist "frontend" echo   ✓ frontend folder found
if exist "mobile" echo   ✓ mobile folder found
if exist "shared" echo   ✓ shared folder found
echo.

echo [2/6] Checking backend installation...
if exist "backend\node_modules" (
    echo   ✓ Backend dependencies installed
) else (
    echo   ✗ Backend dependencies NOT installed
)
echo.

echo [3/6] Checking frontend installation...
if exist "frontend\node_modules" (
    echo   ✓ Frontend dependencies installed
) else (
    echo   ✗ Frontend dependencies NOT installed
)
echo.

echo [4/6] Checking mobile installation...
if exist "mobile\node_modules" (
    echo   ✓ Mobile dependencies installed
) else (
    echo   ✗ Mobile dependencies NOT installed
)
echo.

echo [5/6] Checking environment files...
if exist "backend\.env" (
    echo   ✓ backend\.env exists
) else (
    echo   ! backend\.env not found - create from .env.example
)

if exist "frontend\.env" (
    echo   ✓ frontend\.env exists
) else (
    echo   ! frontend\.env not found - create from .env.example
)
echo.

echo [6/6] Checking documentation...
if exist "START_HERE.txt" echo   ✓ START_HERE.txt
if exist "QUICK_START.md" echo   ✓ QUICK_START.md
if exist "SETUP_GUIDE.md" echo   ✓ SETUP_GUIDE.md
if exist "README.md" echo   ✓ README.md
echo.

color 0B
echo ================================================================================
echo                           ✅ VERIFICATION COMPLETE
echo ================================================================================
echo.

echo Next steps:
echo   1. Start MongoDB (mongod or MongoDB Atlas)
echo   2. Open 3 terminals from this directory
echo   3. Terminal 1: cd backend ^&^& npm run dev
echo   4. Terminal 2: cd frontend ^&^& npm start
echo   5. Terminal 3: cd mobile ^&^& npm run android (optional)
echo.

echo Access points:
echo   - Backend API:  http://localhost:5000
echo   - Frontend Web: http://localhost:3000
echo   - Health Check: http://localhost:5000/api/health
echo.

echo For detailed help, read: START_HERE.txt
echo.

color 07
pause
