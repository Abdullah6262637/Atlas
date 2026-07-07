# Atlas Browser Automation Script
# Run this script using: powershell -ExecutionPolicy Bypass -File .\run.ps1

Write-Host "Starting Vite React Frontend..." -ForegroundColor Yellow
# Launches the Vite dev server in the background using the prefix argument
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev --prefix frontend" -WindowStyle Minimized

Write-Host "Starting Electron Application..." -ForegroundColor Yellow
# Compiles typescript and starts Electron
npm run dev
