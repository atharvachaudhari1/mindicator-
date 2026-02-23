# TraceRoots - Start locally
# Run this from project root. Opens 2 windows: Backend + Frontend.

Write-Host "TraceRoots - Starting Backend (port 8000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\backend'; pip install -r requirements.txt -q; Write-Host 'Backend: http://localhost:8000' -ForegroundColor Cyan; uvicorn main:app --reload --host 0.0.0.0 --port 8000"

Start-Sleep -Seconds 3

Write-Host "TraceRoots - Starting Frontend (port 8081)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\frontend'; Write-Host 'Frontend: http://localhost:8081' -ForegroundColor Cyan; npx expo start --web"

Write-Host "`nBackend and Frontend windows opened. Open http://localhost:8081 in your browser." -ForegroundColor Yellow
