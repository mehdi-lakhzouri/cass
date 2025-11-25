# System Architecture

## Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (Next.js)                       │
│                      http://localhost:3000                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────┐                                                 │
│  │  Home Page │  (Two Cards)                                    │
│  └─────┬──────┘                                                 │
│        │                                                         │
│    ┌───┴────┬────────────────┐                                 │
│    │        │                 │                                 │
│    ▼        ▼                 ▼                                 │
│ Farmers  Individual/    Technician                              │
│  Space    Space          Space                                  │
│    │        │                 │                                 │
│    │        └────────┬────────┘                                 │
│    │                 │                                           │
│    ▼                 ▼                                           │
│ ┌─────────┐    ┌──────────┐                                    │
│ │ Farmer  │    │ Unified  │                                    │
│ │ Signup/ │    │ Signup   │                                    │
│ │ Login   │    │ Form     │                                    │
│ │ (OTP)   │    │ (Email)  │                                    │
│ └────┬────┘    └─────┬────┘                                    │
│      │               │                                           │
│      │               ├──── Role Selection ────┐                │
│      │               │                         │                │
│      ▼               ▼                         ▼                │
│ ┌─────────┐    ┌──────────┐           ┌──────────┐            │
│ │ Farmer  │    │Individual│           │Technician│            │
│ │Dashboard│    │Dashboard │           │Dashboard │            │
│ └─────────┘    └──────────┘           └──────────┘            │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP/REST API
                            │
┌─────────────────────────────────────────────────────────────────┐
│                      BACKEND (NestJS)                            │
│                   http://localhost:3001                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │              Auth Module (/api/v1/auth)                │    │
│  │                                                         │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐│    │
│  │  │ Auth         │  │ OTP          │  │ JWT          ││    │
│  │  │ Controller   │─▶│ Service      │  │ Strategy     ││    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘│    │
│  │         │                                              │    │
│  │         ▼                                              │    │
│  │  ┌──────────────┐  ┌──────────────┐                  │    │
│  │  │ Auth         │  │ Roles        │                  │    │
│  │  │ Service      │  │ Guard        │                  │    │
│  │  └──────────────┘  └──────────────┘                  │    │
│  └────────────────────────────────────────────────────────┘    │
│                            │                                     │
│                            │                                     │
└────────────────────────────┼─────────────────────────────────────┘
                             │
                             │ Mongoose ODM
                             │
┌────────────────────────────────────────────────────────────────┐
│                      MongoDB Database                          │
│                   mongodb://localhost:27017                    │
├────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐     │
│  │  users   │  │ farmers  │  │individuals│ │technicians│     │
│  │          │  │          │  │           │  │          │     │
│  │ • name   │  │ • userId │  │ • userId  │  │ • userId │     │
│  │ • phone  │  │ • farm   │  │ • system  │  │ • maint. │     │
│  │ • email  │  │   location│  │   capacity│  │   type   │     │
│  │ • role   │  │ • farm   │  │ • battery │  │          │     │
│  │ • otp    │  │   type   │  │ • address │  │          │     │
│  └──────────┘  │ • irrig. │  │           │  │          │     │
│                 │   method │  │           │  │          │     │
│                 └──────────┘  └───────────┘  └──────────┘     │
└────────────────────────────────────────────────────────────────┘


## Authentication Flows

### Farmer Authentication (OTP)
```
┌─────────┐     ┌─────────┐     ┌─────────┐     ┌─────────┐
│ Signup  │────▶│  Send   │────▶│ Verify  │────▶│  Login  │
│ Form    │     │  OTP    │     │  OTP    │     │  Page   │
└─────────┘     └─────────┘     └─────────┘     └─────────┘
    │               │                 │               │
    │               │                 │               │
    ▼               ▼                 ▼               ▼
 POST           Generate           Verify          POST
 /farmer/       6-digit            OTP &           /farmer/
 signup         OTP                Return JWT      login
```

### Individual/Technician Authentication (Classic)
```
┌─────────┐     ┌─────────┐     ┌─────────┐
│ Signup  │────▶│ Select  │────▶│  Auto   │
│ Form    │     │  Role   │     │  Login  │
└─────────┘     └─────────┘     └─────────┘
    │               │                 │
    │               │                 │
    ▼               ▼                 ▼
 Shared        Role-Specific      Return JWT
 Fields        Fields Shown       & Dashboard
```

## Data Models

### User (Base Model)
```typescript
{
  full_name: string
  phone_number: string (unique)
  email?: string
  role: FARMER | INDIVIDUAL | TECHNICIAN | ADMIN
  otp?: string
  otpExpiry?: Date
  isVerified: boolean
}
```

### Farmer Profile
```typescript
{
  userId: ObjectId → User
  farm_location?: string
  farm_type?: string
  irrigation_method?: string
}
```

### Individual Profile
```typescript
{
  userId: ObjectId → User
  system_capacity_kwp: number
  has_battery: boolean
  address: string
}
```

### Technician Profile
```typescript
{
  userId: ObjectId → User
  maintenance_type: "company" | "solo"
}
```

## API Endpoints

```
POST   /api/v1/auth/farmer/signup
POST   /api/v1/auth/farmer/login
POST   /api/v1/auth/verify-otp
POST   /api/v1/auth/individual-technician/signup
GET    /api/v1/auth/farmer/profile        [Protected: JWT + FARMER role]
PUT    /api/v1/auth/farmer/profile        [Protected: JWT + FARMER role]
```

## Security Layers

```
┌─────────────────────────────────────────┐
│        Client Request                   │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│     JWT Token Validation                │
│     (Passport JWT Strategy)             │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│     Role-Based Guard                    │
│     (RolesGuard checks user.role)       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│     Route Handler                       │
│     (Controller method executes)        │
└─────────────────────────────────────────┘
```

## Technologies Used

### Backend
- **NestJS**: Node.js framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **Passport.js**: Authentication middleware
- **JWT**: Token-based auth
- **class-validator**: DTO validation

### Frontend
- **Next.js 14**: React framework (App Router)
- **TypeScript**: Type safety
- **shadcn/ui**: Component library
- **Tailwind CSS**: Styling
- **React Hooks**: State management

## Role-Based Access Control (RBAC)

```
┌──────────────┬────────────────────────────────────┐
│    Role      │         Access                     │
├──────────────┼────────────────────────────────────┤
│   FARMER     │ • Farmer dashboard                 │
│              │ • Update farm profile              │
│              │ • View farm data                   │
├──────────────┼────────────────────────────────────┤
│ INDIVIDUAL   │ • Individual dashboard             │
│              │ • View PV system data              │
├──────────────┼────────────────────────────────────┤
│ TECHNICIAN   │ • Technician dashboard             │
│              │ • View maintenance assignments     │
├──────────────┼────────────────────────────────────┤
│   ADMIN      │ • All dashboards                   │
│              │ • User management (future)         │
└──────────────┴────────────────────────────────────┘
```
