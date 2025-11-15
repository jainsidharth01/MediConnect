# Quick Start Guide

## Step 1: Configure Environment Variables

### Backend Configuration

1. Navigate to `backend` folder
2. Create a file named `.env` (no extension)
3. Add the following content:

```
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key
PORT=4000
```

**Important**: Replace the placeholder values with your actual credentials!

### Frontend Configuration

1. Navigate to `frontend` folder
2. Create a file named `.env` (no extension)
3. Add the following content:

```
VITE_BACKEND_URL=http://localhost:4000
```

## Step 2: Run the Application

### Method 1: Using PowerShell Scripts (Windows)

Open **two separate PowerShell windows**:

**Window 1 - Backend:**
```powershell
cd "prescripto_full-stack_doctor_appointment_app"
.\start-backend.ps1
```

**Window 2 - Frontend:**
```powershell
cd "prescripto_full-stack_doctor_appointment_app"
.\start-frontend.ps1
```

### Method 2: Manual Commands

**Terminal 1 - Backend:**
```powershell
cd prescripto_full-stack_doctor_appointment_app\backend
npm start
```

**Terminal 2 - Frontend:**
```powershell
cd prescripto_full-stack_doctor_appointment_app\frontend
npm run dev
```

## Step 3: Access the Application

- **Frontend**: Open http://localhost:5173 in your browser
- **Backend API**: Open http://localhost:4000 in your browser (should show "API Working")

## Dependencies Status

✅ Backend dependencies: Installed
✅ Frontend dependencies: Installed

You're ready to go! 🚀

