# run-dev.ps1 — starts backend and frontend in two new terminals (Windows PowerShell)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

# backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd `"$root\backend`"; npm run dev"

# frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd `"$root\frontend`"; npm run dev"

Write-Host "✅ Started backend and frontend. Two new PowerShell windows are running."
