# PowerShell script to start the backend server
Write-Host "Starting Backend Server..." -ForegroundColor Green
Set-Location -Path ".\backend"
if (Test-Path ".env") {
    Write-Host "✓ .env file found" -ForegroundColor Green
    npm start
} else {
    Write-Host "⚠ Warning: .env file not found!" -ForegroundColor Yellow
    Write-Host "Please create a .env file in the backend folder with the following variables:" -ForegroundColor Yellow
    Write-Host "  - MONGODB_URI" -ForegroundColor Yellow
    Write-Host "  - CLOUDINARY_NAME" -ForegroundColor Yellow
    Write-Host "  - CLOUDINARY_API_KEY" -ForegroundColor Yellow
    Write-Host "  - CLOUDINARY_SECRET_KEY" -ForegroundColor Yellow
    Write-Host "  - PORT (optional, defaults to 4000)" -ForegroundColor Yellow
    Write-Host "See SETUP.md for more details." -ForegroundColor Yellow
    Read-Host "Press Enter to continue anyway (may cause errors)"
    npm start
}

