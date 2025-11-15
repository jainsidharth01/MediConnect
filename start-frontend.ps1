# PowerShell script to start the frontend server
Write-Host "Starting Frontend Server..." -ForegroundColor Green
Set-Location -Path ".\frontend"
if (Test-Path ".env") {
    Write-Host "✓ .env file found" -ForegroundColor Green
    npm run dev
} else {
    Write-Host "⚠ Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Creating default .env file..." -ForegroundColor Yellow
    @"
# Backend API URL
VITE_BACKEND_URL=http://localhost:4000
"@ | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "✓ Default .env file created with VITE_BACKEND_URL=http://localhost:4000" -ForegroundColor Green
    npm run dev
}

