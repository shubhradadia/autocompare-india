# AutoCompare India - Complete Authentication Documentation

> Comprehensive guide for the dynamic authentication system implemented in AutoCompare India

## Quick Overview

The authentication system provides:
- ✅ User registration & login
- ✅ Automatic token refresh on expiration
- ✅ Session persistence across page refreshes
- ✅ Role-based access control (Admin/User)
- ✅ Protected routes
- ✅ Comprehensive error handling

## Table of Contents

1. [Authentication Architecture](#authentication-architecture)
2. [API Endpoints](#api-endpoints)
3. [Frontend Implementation](#frontend-implementation)
4. [Session Management](#session-management)
5. [Token Refresh Flow](#token-refresh-flow)
6. [Testing Guide](#testing-guide)
7. [Troubleshooting](#troubleshooting)

---

## Authentication Architecture

### System Diagram

```
┌──────────────────────────────────────────────────────────┐
│                   Frontend (React)                       │
├──────────────────────────────────────────────────────────┤
│  Pages (Login, Register)                                 │
│       ↓                                                   │
│  AuthContext (manages auth state)                        │
│       ↓                                                   │
│  authService (API calls)                                 │
│       ↓                                                   │
│  apiClient (axios with interceptors)                     │
│       ↓                                                   │
│  localStorage (stores token & user)                      │
└────────────────┬─────────────────────────────────────────┘
                 │ HTTP
                 ↓
┌──────────────────────────────────────────────────────────┐
│                   Backend (Node.js)                      │
├──────────────────────────────────────────────────────────┤
│  Auth Routes (/api/auth/*)                               │
│       ↓                                                   │
│  Auth Controller (business logic)                        │
│       ↓                                                   │
│  Auth Middleware (JWT verification)                      │
│       ↓                                                   │
│  MongoDB (stores users)                                  │
└──────────────────────────────────────────────────────────┘
```

### Key Components

**Frontend:**
- `src/services/authService.js` - Centralized auth API calls
- `src/context/AuthContext.jsx` - Global auth state management
- `src/utils/apiClient.js` - HTTP client with interceptors
- `src/pages/Login.jsx` - Login form
- `src/pages/Register.jsx` - Registration form
- `src/components/Navbar.jsx` - Navigation with logout
- `src/components/ProtectedRoute.jsx` - Route protection

**Backend:**
- `controllers/authController.js` - Auth endpoints
- `middleware/auth.js` - JWT verification
- `models/User.js` - User schema
- `routes/authRoutes.js` - Auth routes

---

## API Endpoints

### Public Endpoints

#### POST `/api/auth/register`
Register a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "63f7b1a2c3d4e5f...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

#### POST `/api/auth/login`
Authenticate user and get JWT token.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "63f7b1a2c3d4e5f...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

#### POST `/api/auth/refresh-token`
Refresh expired JWT token.

**Request:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "63f7b1a2c3d4e5f...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User"
  }
}
```

### Protected Endpoints (Require Bearer Token)

#### GET `/api/auth/profile`
Get logged-in user's profile.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "63f7b1a2c3d4e5f...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "User",
    "profileImage": null
  }
}
```

#### POST `/api/auth/logout`
Logout current user.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

---

## Frontend Implementation

### Using Authentication in Components

```javascript
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const {
    user,              // Current user object
    token,             // JWT token
    loading,           // Loading state
    isAuthenticated,   // Boolean
    isAdmin,           // Boolean
    login,             // Method to login
    register,          // Method to register
    logout,            // Method to logout
    error,             // Error message
  } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <div>Please login</div>;

  return (
    <div>
      <h1>Welcome, {user.name}!</h1>
      {isAdmin && <p>You are an admin</p>}
    </div>
  );
}
```

### Protected Routes

```javascript
import ProtectedRoute from './components/ProtectedRoute';

<Routes>
  {/* Public routes */}
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />

  {/* Protected routes */}
  <Route
    path="/compare"
    element={
      <ProtectedRoute>
        <Compare />
      </ProtectedRoute>
    }
  />

  {/* Admin only routes */}
  <Route
    path="/admin/dashboard"
    element={
      <ProtectedRoute requireAdmin={true}>
        <AdminDashboard />
      </ProtectedRoute>
    }
  />
</Routes>
```

---

## Session Management

### How Sessions Work

1. **Login:** User credentials sent to backend → JWT token received → Stored in localStorage
2. **Page Refresh:** Token & user restored from localStorage instantly
3. **API Calls:** Token automatically added to every request header
4. **Token Expiration:** 401 error triggers auto-refresh → New token retrieved → Request retried
5. **Logout:** Session cleared from localStorage → Redirected to login

### LocalStorage Structure

```javascript
// localStorage.token
"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2M2Y3YjFhMmMzZDRlNWY2ZzdoOCIsInJvbGUiOiJVc2VyIiwiaWF0IjoxNjc0NTAwMDAwLCJleHAiOjE2NzQ1ODY0MDB9..."

// localStorage.user
{
  "id": "63f7b1a2c3d4e5f6g7h8",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "User"
}
```

### Session Persistence Features

✅ **Automatic Restore** - Session restores from localStorage on page load
✅ **Transparent Refresh** - Expired tokens refreshed automatically
✅ **No Logout on Refresh** - Page refresh doesn't clear session
✅ **Browser Restart** - Session persists even after browser closes
✅ **Multi-Tab Sync** - All tabs share the same localStorage

---

## Token Refresh Flow

### Automatic Token Refresh Process

```
User Makes API Request
       ↓
Response Interceptor Checks Status
       ↓
Status 401 (Unauthorized)?
  ├─ YES → Is token refresh already in progress?
  │        ├─ NO → Lock refresh, call /auth/refresh-token
  │        │       ├─ Success → Get new token
  │        │       │            ├─ Update localStorage
  │        │       │            ├─ Retry original request
  │        │       │            └─ ✅ Request succeeds
  │        │       │
  │        │       └─ Fail → Logout user automatically
  │        │
  │        └─ YES (already refreshing) → Wait for refresh
  │                                      └─ Use new token
  │
  └─ NO → Other error → Reject promise
```

### Configuration

**Token Expiry Settings (Backend .env):**
```env
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d              # Token expires in 7 days
JWT_REFRESH_SECRET=refresh-secret
BCRYPT_ROUNDS=10           # Password hashing rounds
```

**API Base URL (Frontend .env):**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Testing Guide

### Test 1: Registration & Login

```
1. Open http://localhost:3002/
2. Click "Register"
3. Fill form with:
   - Name: John Doe
   - Email: john@test.com
   - Password: password123
4. ✅ Should redirect to home (auto-logged in)
5. Check navbar shows your name
6. Logout
7. Click "Login"
8. Use same email/password
9. ✅ Should be logged in again
```

### Test 2: Session Persistence

```
1. Login successfully
2. Note your name in navbar
3. Press F5 (refresh page)
4. ✅ You should STILL be logged in (not redirected to login)
5. Your name still shows in navbar
6. Open DevTools → Application → LocalStorage
7. ✅ "token" and "user" should exist
```

### Test 3: Protected Routes

```
1. While logged out, try to access http://localhost:3002/compare
2. ✅ Should redirect to login
3. Login
4. Now try /compare
5. ✅ Should load the page
6. Logout
7. Try /compare again
8. ✅ Should redirect to login
```

### Test 4: Admin Routes

```
1. Login with admin account (email: admin@demo.com)
2. ✅ You should see "ADMIN" badge in navbar
3. ✅ Should have access to /admin/dashboard
4. Try to access /admin/dashboard while logged out
5. ✅ Should redirect to login
```

### Test 5: Auto Token Refresh (Advanced)

```
Backend Setup (optional):
1. Change JWT_EXPIRE=30s in backend/.env
2. Restart backend

Test:
1. Login successfully
2. Wait 35 seconds (without closing browser)
3. Make an API request (click any button)
4. Open DevTools → Network tab
5. ✅ Should see POST request to /auth/refresh-token
6. ✅ Original request should succeed with new token
```

---

## Troubleshooting

### Issue: "Redirected to login after page refresh"

**Causes:**
- Backend not running
- JWT_SECRET mismatch
- localStorage cleared

**Solutions:**
```bash
# 1. Verify backend is running
cd backend
npm run dev

# 2. Check .env JWT_SECRET
# Backend .env should have JWT_SECRET set

# 3. Try clearing and logging in again
# DevTools → Application → Storage → Clear All
# Then login fresh
```

### Issue: "Login page loads but doesn't respond"

**Causes:**
- Backend API not accessible
- Network error
- Wrong API URL

**Solutions:**
```bash
# 1. Verify API URL in frontend/.env
VITE_API_BASE_URL=http://localhost:5000/api

# 2. Check backend is running on port 5000
# When you start backend, you should see:
# Server running on port 5000

# 3. Test connection manually
# In browser console:
fetch('http://localhost:5000/api/health')
  .then(r => r.json())
  .then(console.log)
```

### Issue: "Token errors in console"

**Causes:**
- JWT_SECRET not set
- Token malformed
- Token expired without refresh

**Solutions:**
```javascript
// Check what's in localStorage:
localStorage.getItem('token')
localStorage.getItem('user')

// If either is null, user is not logged in
// If present but causing errors, try:
localStorage.clear()
// Then login again
```

### Issue: "CORS errors"

**Solutions:**
```javascript
// Backend already has CORS enabled
// But verify server.js has:

const cors = require('cors');
app.use(cors());  // ✅ Should be there

// If not working:
// 1. Restart backend
// 2. Clear browser cache (Ctrl+Shift+Delete)
// 3. Try incognito/private window
```

---

## Environment Variables

### Backend Setup

**File:** `backend/.env`

```env
# Database
MONGO_URI=mongodb://localhost:27017/autocompare-india

# Authentication
JWT_SECRET=your_jwt_secret_key_autocompare_india_2024
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_refresh_secret_key
BCRYPT_ROUNDS=10

# Server
PORT=5000
NODE_ENV=development
```

### Frontend Setup

**File:** `frontend/.env`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## Security Features

✅ **Password Hashing** - bcrypt with 10 salt rounds
✅ **JWT Signing** - Cryptographic signing with secret
✅ **Bearer Tokens** - Standard HTTP Authorization header
✅ **Token Expiration** - Automatic expiry after 7 days
✅ **Token Refresh** - Secure refresh mechanism
✅ **CORS Protection** - Backend CORS enabled
✅ **Request Timeout** - 30-second timeout on requests
✅ **Secure Headers** - Helmet.js for HTTP headers

---

## Common Use Cases

### Use Case 1: Redirect user to login if not authenticated

```javascript
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

function PrivatePage() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" />;

  return <div>This is a private page</div>;
}
```

### Use Case 2: Show different UI based on admin status

```javascript
function Dashboard() {
  const { user, isAdmin } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.name}</h1>
      {isAdmin ? (
        <AdminPanel />
      ) : (
        <UserPanel />
      )}
    </div>
  );
}
```

### Use Case 3: Handle logout properly

```javascript
function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
```

---

## Files Reference

### Frontend Files
- `src/services/authService.js` - Auth API service
- `src/context/AuthContext.jsx` - Auth state management
- `src/utils/apiClient.js` - HTTP client
- `src/pages/Login.jsx` - Login page
- `src/pages/Register.jsx` - Register page
- `src/components/Navbar.jsx` - Navigation with auth
- `src/components/ProtectedRoute.jsx` - Route protection

### Backend Files
- `controllers/authController.js` - Auth business logic
- `middleware/auth.js` - JWT verification
- `models/User.js` - User database model
- `routes/authRoutes.js` - Auth API routes

---

## Support & Help

For more information, refer to:
- Backend docs: `/backend/SETUP_GUIDE.md`
- Frontend docs: `/frontend/README.md`
- API documentation: Check individual endpoint sections above

---

**Last Updated:** April 12, 2026
**Status:** Production Ready ✅
