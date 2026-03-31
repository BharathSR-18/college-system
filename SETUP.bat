@echo off
echo ============================================================
echo  SLN College Digital Campus - Setup Script (Windows)
echo  Sri Lakshminarasimhaswamy Arts and Commerce PU College
echo ============================================================
echo.

echo [1/5] Checking Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found! Download from https://nodejs.org
    pause
    exit /b 1
)
echo Node.js found!

echo.
echo [2/5] Installing Backend dependencies...
cd backend
copy .env.example .env
echo.
echo  *** IMPORTANT: Edit backend\.env file with your MongoDB URI ***
echo  Get free MongoDB Atlas at: https://cloud.mongodb.com
echo.
call npm install
cd ..

echo.
echo [3/5] Installing Frontend dependencies...
cd frontend
copy .env.example .env
call npm install
cd ..

echo.
echo [4/5] Installing root dependencies...
call npm install

echo.
echo ============================================================
echo  SETUP COMPLETE!
echo ============================================================
echo.
echo  NEXT STEPS:
echo  1. Edit backend\.env  ^(add MongoDB URI, JWT_SECRET^)
echo  2. Run: START.bat
echo  3. Open: http://localhost:5173
echo.
echo  DEMO LOGIN CREDENTIALS:
echo  Admin:   principal@slnpucollege.edu.in  / Admin@1234
echo  Staff:   nagaraj@slnpucollege.edu.in   / Staff@1234
echo  Student: priya@student.in              / Student@1234
echo  Parent:  parent@slnpucollege.edu.in    / Parent@1234
echo.
echo  To seed demo data: SEED.bat
echo ============================================================
pause
