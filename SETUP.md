# Setup Guide - Prescripto Doctor Appointment App

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB instance
- Cloudinary account (for image uploads)
- npm or yarn package manager

## Environment Setup

### Backend Environment Variables

1. Navigate to the `backend` folder
2. Create a `.env` file with the following variables:

```env
# MongoDB Connection String
# Format: mongodb+srv://<username>:<password>@<cluster>.mongodb.net
# Note: Do NOT use '@' symbol in your database user's password
MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net

# Cloudinary Configuration (for image uploads)
# Get these from: https://console.cloudinary.com/
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_secret_key

# Server Port (optional, defaults to 4000)
PORT=4000
```

### Frontend Environment Variables

1. Navigate to the `frontend` folder
2. Create a `.env` file with the following variable:

```env
# Backend API URL
VITE_BACKEND_URL=http://localhost:4000
```

## Installation Steps

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

## Running the Application

### Option 1: Run Backend and Frontend Separately (Recommended)

#### Terminal 1 - Backend Server:

```bash
cd backend
npm start
```

Or for development with auto-reload:

```bash
cd backend
npm run server
```

Backend will run on: **http://localhost:4000**

#### Terminal 2 - Frontend Development Server:

```bash
cd frontend
npm run dev
```

Frontend will run on: **http://localhost:5173**

### Option 2: Using PowerShell (Windows)

#### Terminal 1 - Backend:

```powershell
cd prescripto_full-stack_doctor_appointment_app\backend
npm start
```

#### Terminal 2 - Frontend:

```powershell
cd prescripto_full-stack_doctor_appointment_app\frontend
npm run dev
```

## Verifying the Setup

1. **Backend**: Open http://localhost:4000 in your browser. You should see "API Working"
2. **Frontend**: Open http://localhost:5173 in your browser. You should see the Prescripto homepage

## Troubleshooting

### MongoDB Connection Issues
- Ensure your MongoDB URI is correct
- Check if your IP is whitelisted in MongoDB Atlas
- Verify your username and password don't contain special characters that need URL encoding

### Cloudinary Issues
- Make sure your Cloudinary credentials are correct
- Verify your Cloudinary account is active

### Port Already in Use
- Backend: Change `PORT` in `.env` file
- Frontend: Change port in `vite.config.js` or kill the process using port 5173

## Next Steps

1. Set up your MongoDB database
2. Configure Cloudinary for image uploads
3. Create an admin account (if needed)
4. Start using the application!

