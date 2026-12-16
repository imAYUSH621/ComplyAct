@echo off
setlocal

echo [AIRIA-COMPLY] Starting Backend...
start "AIRIA-COMPLY Backend" cmd /c "cd c:\Users\ANANTMADHAV\PROJECTS\AMAZON NOVA AI\AIRIA-Comply\backend && python -m uvicorn main:app --reload --port 8000"

echo [AIRIA-COMPLY] Starting Frontend...
start "AIRIA-COMPLY Frontend" cmd /c "cd c:\Users\ANANTMADHAV\PROJECTS\AMAZON NOVA AI\AIRIA-Comply\frontend && npm run dev"

echo [AIRIA-COMPLY] Launching Browser...
timeout /t 5
start http://localhost:3000

echo [AIRIA-COMPLY] Dashboard is LIVE at http://localhost:3000
echo [AIRIA-COMPLY] Backend is LIVE at http://localhost:8000
echo Check the 'Reasoning Stream' for real-time AIRIA platform logs.
pause
