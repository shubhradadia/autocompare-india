# 🚀 Quick Start Testing Guide

## ✅ Servers Status
Both servers are **already running**:
- **Frontend:** http://localhost:3002
- **Backend API:** http://localhost:5000/api
- **Database:** MongoDB connected ✓

## 🎯 Start Testing Now

### Step 1: Open Frontend
```
👉 Go to http://localhost:3002
```
You should see:
- ✅ AutoCompare India home page
- ✅ Featured cars displayed
- ✅ Orange navbar at top (#FF6B35)
- ✅ Colorful car cards

---

## 🧪 Quick Test Scenarios (5-10 minutes)

### Scenario 1: Fresh Registration & Session Persistence (MOST IMPORTANT)

1. **Open DevTools** - Press `F12`
   - Go to Application → Storage → LocalStorage
   - Select http://localhost:3002
   - **Clear All** (to start fresh)

2. **Go to Register** - Click "Sign Up" in navbar
   - Name: `Tester`
   - Email: `test@example.com` (unique for each test)
   - Password: `Test123456`
   - Confirm: `Test123456`
   - Click "Sign Up"
   - ✅ Should auto-login and show "Tester" in navbar

3. **Check localStorage**
   - DevTools → Application → LocalStorage
   - ✅ Should see `token` and `user` keys

4. **Critical Test: Press F5 (Refresh Page)**
   - ✅ **MUST STAY LOGGED IN** (navbar shows "Tester")
   - ❌ Should NOT redirect to login
   - ✅ localStorage still has token/user

5. **Refresh Multiple Times**
   - F5, F5, F5
   - ✅ Should stay logged in each time

6. **Navigate to Protected Route**
   - Click "Compare" in navbar
   - ✅ Should load /compare page
   - Press F5
   - ✅ Should STILL be on /compare, not redirected to login

---

### Scenario 2: Login & Logout

1. **Logout**
   - Look for user menu in navbar (top right)
   - Click dropdown/logout button
   - ✅ Should redirect to home
   - ✅ Navbar should show "Sign In" button instead of username

2. **Go to Login** - Click "Sign In" in navbar
   - Email: `test@example.com`
   - Password: `Test123456`
   - Click "Sign In"
   - ✅ Should auto-login again
   - ✅ Navbar shows "Tester"

3. **Check DevTools - Network Tab**
   - Open DevTools → Network tab
   - Refresh page
   - Look for API calls to `/api/auth/login` or car endpoints
   - Click on any API call
   - Go to "Headers" tab
   - ✅ Should see `Authorization: Bearer [long-token]` header

---

### Scenario 3: Car Browsing (Responsiveness)

1. **Home Page**
   - Click "Browse Cars" or go to `/cars`
   - ✅ Should see grid of cars

2. **Mobile Responsiveness**
   - Press F12 (DevTools)
   - Click device toggle (top-left of DevTools)
   - Select "iPhone 12" or "iPhone SE"
   - ✅ Should stack vertically (1 column)
   - ✅ Should be readable on mobile
   - ✅ Images should load

3. **Desktop View**
   - Restore DevTools to full width
   - ✅ Should show 4 car columns
   - ✅ Better spacing than mobile

4. **Car Detail**
   - Click on any car
   - ✅ Should show full car details
   - ✅ Image loads
   - ✅ Specs display properly

---

### Scenario 4: Protected Routes Test

1. **Open New Incognito Window**
   - Ctrl+Shift+N (Windows/Linux) or Cmd+Shift+N (Mac)
   - Go to http://localhost:3002/compare
   - ✅ Should redirect to login (not logged in)

2. **Try Admin Dashboard** (if applicable)
   - Go to http://localhost:3002/admin/dashboard
   - ✅ Should redirect to login or home

---

## 🔴 Common Issues & Fixes

### Issue: Page shows "Cannot connect to server"
```
✅ Fix: Make sure backend is running
   - Check: port 5000 should be listening
   - Terminal: npm run dev (in backend folder)
```

### Issue: Session lost after F5 refresh (User logs out)
```
❌ This should NOT happen anymore - we fixed this!
   If it happens:
   1. Check DevTools → Console for errors
   2. Check DevTools → Network for failed API calls
   3. Check localStorage is working (Application → Storage)
   4. Restart both servers: npm run dev in both frontend & backend
```

### Issue: Orange color (#FF6B35) not showing
```
✅ Tailwind CSS might not be compiled
   - Terminal: npm run dev (restart frontend)
   - Check: Delete .vite cache if needed
```

### Issue: "Cannot POST /api/auth/register"
```
✅ Backend not running or port 5000 wrong
   - Check VITE_API_BASE_URL in frontend/.env
   - Should be: http://localhost:5000/api
   - Restart backend: npm run dev (in backend)
```

---

## 📋 Essential Checks

### DevTools Console Tab
- ✅ No red error messages
- ✅ No "Cannot fetch from API" errors
- ✅ Can have info logs (they're normal)

### DevTools Network Tab
- ✅ All API calls return 200 status
- ✅ Images load (Status 200)
- ✅ No 404 errors on assets
- ✅ No 500 errors from backend

### Browser LocalStorage
- ✅ After login: `token` and `user` exist
- ✅ After logout: Both removed
- ✅ After page refresh while logged in: Both still exist

### Color Scheme
- ✅ Primary (buttons, highlights): #FF6B35 (orange)
- ✅ Secondary (navbar): #004E89 (dark blue)
- ✅ Consistent across all pages

---

## 📊 Summary Page

After testing, check:
- ✅ Session persists on F5 refresh
- ✅ Login → Auto-logged in → Shows in navbar
- ✅ Logout → Redirected to home → "Sign In" shows
- ✅ Protected routes accessible when logged in
- ✅ Protected routes redirect to login when logged out
- ✅ Mobile/tablet/desktop responsive
- ✅ No console errors
- ✅ API calls authorized (have Bearer token)

---

## 🎉 Success Criteria

**All of these must be TRUE:**

| Item | Status | Notes |
|------|--------|-------|
| Frontend loads on :3002 | ✅/❌ | Should see home page |
| Register works | ✅/❌ | Can create new account |
| Auto-login after register | ✅/❌ | Navbar shows username |
| Session persists on F5 | ✅/❌ | **CRITICAL** - stays logged in |
| Protected routes work | ✅/❌ | Can access /compare when logged in |
| Logout works | ✅/❌ | Redirects and clears session |
| Mobile responsive | ✅/❌ | Stacks on mobile without side scrolling |
| No console errors | ✅/❌ | DevTools → Console clean |
| API calls authorized | ✅/❌ | Bearer token in headers |

---

## 📞 Need Help?

1. **Session Persistence Issues** → Check AUTH_DOCUMENTATION.md
2. **API Errors** → Check backend console and `.env` files
3. **Styling Issues** → Check Tailwind config (tailwind.config.js)
4. **Database Issues** → Verify MongoDB running and MONGO_URI in backend/.env

---

## ⏱️ Estimated Testing Time
- Quick smoke test: **5 minutes**
- Comprehensive testing: **15-20 minutes**
- Full testing with all scenarios: **30 minutes**

**Start with the Quick Test Scenarios above and work your way through!**

---

**Frontend URL:** http://localhost:3002  
**Backend API:** http://localhost:5000/api  
**Status:** ✅ Ready for Testing
