# Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running

## Setup (5 minutes)

### 1. Start MongoDB
Open a terminal and run:
```bash
mongod
```

### 2. Start Backend
Open a new terminal:
```bash
cd backend
npm run start:dev
```
✅ Backend running at http://localhost:3001

### 3. Start Frontend
Open another terminal:
```bash
cd frontend
npm run dev
```
✅ Frontend running at http://localhost:3000

## Test the Application

### Option 1: Farmer Flow
1. Open http://localhost:3000
2. Click **"Farmers Space"**
3. Fill in:
   - Full Name: "John Farmer"
   - Phone: "+1234567890"
4. Click **Sign Up**
5. Check your backend terminal for the OTP code (e.g., "123456")
6. Enter the OTP in the modal
7. Wait for the 2-second spinner
8. You'll be redirected to the login page
9. Login with same credentials
10. Enter the new OTP from the backend console
11. Access your dashboard
12. Complete your profile with farm details

### Option 2: Individual Flow
1. Open http://localhost:3000
2. Click **"Individual / Technician Space"**
3. Fill in:
   - Full Name: "Jane Doe"
   - Email: "jane@example.com"
   - Phone: "+9876543210"
4. Select **"Individual (Particulier)"**
5. Notice the form shows additional fields:
   - System Capacity (kWp): "5.5"
   - Has Battery: Select "Yes" or "No"
   - Address: "123 Main St"
6. Click **Sign Up**
7. You'll be auto-logged in and redirected to individual dashboard

### Option 3: Technician Flow
1. Open http://localhost:3000
2. Click **"Individual / Technician Space"**
3. Fill in:
   - Full Name: "Mike Tech"
   - Email: "mike@example.com"
   - Phone: "+5555555555"
4. Select **"Technician"**
5. Notice the form shows:
   - Maintenance Type: Select "Company" or "Solo"
6. Click **Sign Up**
7. You'll be auto-logged in and redirected to technician dashboard

## API Testing with curl

### Test Farmer Signup
```bash
curl -X POST http://localhost:3001/api/v1/auth/farmer/signup \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Test Farmer","phone_number":"+1111111111"}'
```

### Test Individual Signup
```bash
curl -X POST http://localhost:3001/api/v1/auth/individual-technician/signup \
  -H "Content-Type: application/json" \
  -d '{
    "full_name":"Test Individual",
    "email":"test@example.com",
    "phone_number":"+2222222222",
    "role":"INDIVIDUAL",
    "system_capacity_kwp":10.5,
    "has_battery":true,
    "address":"Test Address"
  }'
```

## Troubleshooting

### Backend won't start
- Make sure MongoDB is running: `mongod`
- Check if port 3001 is available
- Verify .env file exists in backend folder

### Frontend won't start
- Check if port 3000 is available
- Run `npm install` in the frontend folder

### OTP not appearing
- Check the backend terminal/console
- OTP codes are printed there during development

### Can't login after signup
- Make sure you're using the exact same phone number
- OTP expires after 5 minutes
- Check backend console for the new OTP code

## Features Checklist

✅ Two cards on home page
✅ Farmer icon on Farmers Space card
✅ Farmer signup with phone + OTP
✅ OTP modal for verification
✅ 2-second loading spinner after OTP
✅ Farmer login with phone + OTP
✅ Farmer dashboard with profile completion
✅ Individual/Technician signup form
✅ Role selection radio button
✅ Dynamic fields based on role
✅ Individual fields: system_capacity_kwp, has_battery, address
✅ Technician fields: maintenance_type (company/solo)
✅ JWT authentication
✅ Role-based access control
✅ Protected routes with guards
✅ MongoDB integration
✅ All shadcn components as requested

Enjoy your RBAC platform! 🚀
