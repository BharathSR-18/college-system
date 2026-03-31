@echo off
echo ============================================================
echo  Starting SLN College Digital Campus...
echo ============================================================
echo.
echo  Backend:  http://localhost:5000
echo  Frontend: http://localhost:5173
echo.
echo  Press Ctrl+C in each window to stop
echo ============================================================

start "SLN College - Backend API" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
start "SLN College - Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 5 /nobreak >nul
start "" "http://localhost:5173"
