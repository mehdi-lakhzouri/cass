# RBAC Authentication System

A full-stack web application with Role-Based Access Control (RBAC) using NestJS, Next.js, and MongoDB.

## Features

- **Role-based authentication** for Farmers, Individuals, and Technicians
- **OTP authentication** for Farmers via phone number
- **Classic signup** for Individuals and Technicians
- **JWT-based authorization** with role guards
- **Dynamic forms** with conditional fields based on user role

## Tech Stack

### Backend
- NestJS
- MongoDB with Mongoose
- JWT authentication
- Passport.js
- Class Validator

### Frontend
- Next.js 14 (App Router)
- TypeScript
- shadcn/ui components
- Tailwind CSS

## Project Structure

```
backend/
├── src/
│   ├── auth/              # Auth module with JWT, OTP, guards
│   ├── schemas/           # MongoDB schemas (User, Farmer, Individual, Technician)
│   ├── dto/               # Data Transfer Objects
│   ├── app.module.ts
│   └── main.ts

frontend/
├── app/
│   ├── page.tsx                        # Home page with role cards
│   ├── farmer/
│   │   ├── signup/page.tsx            # Farmer signup with OTP
│   │   ├── login/page.tsx             # Farmer login with OTP
│   │   └── dashboard/page.tsx         # Farmer profile completion
│   ├── auth/
│   │   └── signup/page.tsx            # Individual/Technician signup
│   ├── individual/dashboard/page.tsx  # Individual dashboard
│   └── technician/dashboard/page.tsx  # Technician dashboard
└── components/ui/                      # shadcn components
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies (already done):
```bash
npm install
```

3. Create a `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/rbac-app
JWT_SECRET=your-secret-key-change-in-production
PORT=3001
```

4. Start MongoDB (if using local):
```bash
mongod
```

5. Start the backend:
```bash
npm run start:dev
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes (`/api/v1/auth`)

#### Farmer Routes
- `POST /farmer/signup` - Register a farmer (sends OTP)
- `POST /farmer/login` - Login farmer (sends OTP)
- `POST /verify-otp` - Verify OTP code
- `GET /farmer/profile` - Get farmer profile (protected)
- `PUT /farmer/profile` - Update farmer profile (protected)

#### Individual/Technician Routes
- `POST /individual-technician/signup` - Register individual or technician

## User Roles

### FARMER
**Signup Fields:**
- full_name
- phone_number

**Profile Fields:**
- farm_location
- farm_type
- irrigation_method

**Authentication:** Phone + OTP

### INDIVIDUAL
**Signup Fields:**
- full_name
- email
- phone_number
- system_capacity_kwp (Number)
- has_battery (Boolean)
- address

**Authentication:** Classic email/phone signup

### TECHNICIAN
**Signup Fields:**
- full_name
- email
- phone_number
- maintenance_type ("company" or "solo")

**Authentication:** Classic email/phone signup

## User Flows

### Farmer Flow
1. Click "Farmers Space" card on home page
2. Fill signup form (name + phone)
3. Enter OTP from modal
4. See 2-second loading spinner
5. Redirected to farmer login
6. Login with name + phone
7. Enter OTP
8. Access farmer dashboard
9. Complete profile (farm details)

### Individual/Technician Flow
1. Click "Individual / Technician Space" card
2. Fill shared fields (name, email, phone)
3. Select role (Individual or Technician)
4. Form dynamically shows role-specific fields
5. Submit and auto-login
6. Redirected to role-specific dashboard

## Security Features

- JWT tokens with 7-day expiration
- Role-based guards (RolesGuard)
- OTP expiration (5 minutes)
- Password-less authentication for farmers
- Protected routes requiring authentication

## Development Notes

### OTP Service
Currently logs OTP to console. In production:
- Integrate with SMS provider (Twilio, AWS SNS, etc.)
- Remove OTP from API responses
- Implement rate limiting

### Database Models
- **User**: Base user with role
- **Farmer**: Additional farmer-specific data
- **Individual**: PV system details
- **Technician**: Maintenance type

### RBAC Implementation
- Roles defined in `UserRole` enum
- `@Roles()` decorator for route protection
- `RolesGuard` validates user roles
- JWT strategy extracts user from token

## Testing

1. Start backend and ensure MongoDB is running
2. Start frontend
3. Navigate to `http://localhost:3000`
4. Test farmer signup/login flow
5. Test individual/technician signup
6. Check console for OTP codes during farmer auth

## Future Enhancements

- Email verification for individuals/technicians
- Password reset functionality
- Admin panel for user management
- Profile photo uploads
- Multi-factor authentication
- SMS provider integration
- Rate limiting and security hardening

## License

MIT
