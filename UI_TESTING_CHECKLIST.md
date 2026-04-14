# UI Testing Checklist - AutoCompare India

**Test Date:** [Today]  
**Tester:** [Your Name]  
**Status:** In Progress

---

## 🎯 1. Access & Navigation

- [ ] **Home Page** - Visit http://localhost:3002/
  - [ ] Page loads without errors
  - [ ] Hero section displays correctly with background
  - [ ] Featured cars grid displays (5-8 cards)
  - [ ] Card images load properly
  - [ ] "View All Cars" button is clickable
  - [ ] Navbar is visible at top with logo
  - [ ] Color scheme matches: Primary (#FF6B35), Secondary (#004E89)

- [ ] **Navbar**
  - [ ] Logo is clickable and returns to home
  - [ ] Navigation links present (Home, Cars, Compare, Dashboard admin-only)
  - [ ] On desktop: All items visible
  - [ ] On mobile: Hamburger menu appears
  - [ ] Mobile menu expands/collapses properly

---

## 🔐 2. Authentication Flow - Fresh User

**Clear localStorage first:** Open DevTools → Application → Storage → Clear All

### Registration

- [ ] **Access Register Page** - Click "Sign Up" or go to /register
  - [ ] Form displays all fields: Name, Email, Password, Confirm Password
  - [ ] Placeholder text is visible
  - [ ] Form looks good on mobile and desktop

- [ ] **Form Validation**
  - [ ] Submit empty form → Shows error for all fields
  - [ ] Enter invalid email (e.g., "test") → Shows "Invalid email" error
  - [ ] Enter password < 6 chars → Shows "At least 6 characters" error
  - [ ] Passwords don't match → Shows "Passwords don't match" error
  - [ ] All validations work on blur and submit

- [ ] **Successful Registration**
  - [ ] Enter valid data:
    - Name: Test User
    - Email: testuser@example.com
    - Password: Test123456
    - Confirm: Test123456
  - [ ] Click "Sign Up"
  - [ ] Loading state shows (button becomes loading/disabled)
  - [ ] ✅ Success message appears (toast notification)
  - [ ] **CRITICAL**: Auto-redirects to Home page
  - [ ] **CRITICAL**: User is already logged in (check navbar - should show username)
  - [ ] Check localStorage: Should have "token" and "user" keys
  - [ ] DevTools → Application → Cookies → Check for auth tokens

### Login Testing

- [ ] **Logout First** - Click logout in navbar, confirm page redirects to login

- [ ] **Login Page** - Go to /login
  - [ ] Form displays: Email and Password fields
  - [ ] "Forgot password?" link is present
  - [ ] "Create account?" link is present

- [ ] **Form Validation**
  - [ ] Submit empty form → Shows error
  - [ ] Enter wrong email format → Shows error
  - [ ] Login with non-existent account → Shows error message
  - [ ] Login with correct email, wrong password → Shows "Invalid credentials" error

- [ ] **Successful Login**
  - [ ] Email: testuser@example.com
  - [ ] Password: Test123456
  - [ ] Click "Sign In"
  - [ ] Loading state shows
  - [ ] ✅ User logged in, redirects to Home
  - [ ] Navbar shows username

---

## 🛡️ 3. Session Persistence (CRITICAL)

**Important:** This tests the most important issue we fixed!

- [ ] **Login** - Log in successfully, verify navbar shows username
- [ ] **Refresh Page** - Press F5 to refresh entire page
  - [ ] **CRITICAL**: Should STAY logged in
  - [ ] Navbar should still show username (NOT "Sign In" button)
  - [ ] NO redirect to login page

- [ ] **Multiple Refreshes** - F5 several more times
  - [ ] Should stay logged in each time
  - [ ] localStorage should still have token and user

- [ ] **Navigate and Refresh**
  - [ ] Go to /compare (protected route)
  - [ ] Refresh page
  - [ ] **Should stay on /compare**, NOT redirect to login

- [ ] **Browser Restart Simulation**
  - [ ] Open new tab, go to http://localhost:3002
  - [ ] **Should still be logged in** (localStorage preserved across tabs)

---

## 🚗 4. Car Listing Page

- [ ] **Navigation** - Click "Browse Cars" or go to /cars
  - [ ] Page loads with all cars displayed
  - [ ] Grid layout responsive (4 cols desktop, 2 tablet, 1 mobile)
  - [ ] Car cards show: Image, Name, Brand, Price, Key Specs

- [ ] **Car Cards**
  - [ ] All 50+ cars display correctly
  - [ ] Images load (public/images/cars/*.avif files)
  - [ ] Card shadows and hover effects work
  - [ ] Hover effect: Card lifts/scales slightly

- [ ] **Search Functionality**
  - [ ] Search box is visible at top
  - [ ] Type car name (e.g., "Swift")
  - [ ] Results filter in real-time
  - [ ] Clear search shows all cars again
  - [ ] Case-insensitive search works

- [ ] **Filters** (if implemented)
  - [ ] Filter by brand works
  - [ ] Filter by price range works
  - [ ] Multiple filters can be applied
  - [ ] Clear filters button works

---

## 🔍 5. Car Detail Page

- [ ] **Navigation** - Click on any car card
  - [ ] Opens detailed view for that car
  - [ ] URL shows car ID: /car/:id
  - [ ] Page loads without errors

- [ ] **Car Details Display**
  - [ ] Large car image loads
  - [ ] Car name and brand in title
  - [ ] Price prominently displayed
  - [ ] Full specifications table displays:
    - Engine, Fuel Type, Transmission, Mileage, etc.
  - [ ] Features list displays (if available)
  - [ ] Pros/Cons lists display (if available)

- [ ] **Actions**
  - [ ] "Compare" button is available if logged in
  - [ ] "Back" button returns to car listing
  - [ ] "Add to Compare" works (adds to comparison)

- [ ] **User States**
  - [ ] Logged in: "Compare" button accessible
  - [ ] Not logged in: "Compare" shows login prompt or disables

---

## ⚖️ 6. Comparison Page

- [ ] **Navigation** - Go to /compare
  - [ ] If not logged in → Redirect to login
  - [ ] If logged in → Load comparison page

- [ ] **Page Structure**
  - [ ] Left sidebar shows selected cars list (or empty if no cars)
  - [ ] Main area shows side-by-side comparison
  - [ ] Add/Remove car controls visible

- [ ] **Add Cars to Compare**
  - [ ] Go to car listing
  - [ ] Click "Compare" on 2-3 different cars
  - [ ] Return to /compare
  - [ ] Selected cars appear in comparison table
  - [ ] Specifications align in columns for easy compare

- [ ] **Remove Cars**
  - [ ] Click "X" or "Remove" on a car in comparison
  - [ ] Car removes from table
  - [ ] Remaining cars adjust layout

- [ ] **Compare Functionality**
  - [ ] Scroll horizontally (mobile) to see all cars
  - [ ] Specifications clearly highlighted for differences
  - [ ] Easier to spot which car has better specs

- [ ] **Clear Comparison**
  - [ ] "Clear All" button removes all cars
  - [ ] Table becomes empty

---

## 👨‍💼 7. Admin Dashboard (if logged in as admin)

**Note:** Skip this if you don't have admin account

- [ ] **Access Dashboard**
  - [ ] Go to /admin/dashboard
  - [ ] If admin: Page loads with statistics
  - [ ] If not admin: Redirect to home

- [ ] **Dashboard Statistics**
  - [ ] Total Cars count displayed
  - [ ] Total Users count displayed
  - [ ] Total Comparisons count displayed
  - [ ] Popular Cars chart/list shown

- [ ] **Admin Features** (if implemented)
  - [ ] Add New Car button accessible
  - [ ] Edit Car functionality works
  - [ ] Delete Car functionality works
  - [ ] View Users list works
  - [ ] Car Management CRUD operations

---

## 🎨 8. Responsive Design

### Mobile (iPhone 12 - 390px width)
- [ ] **Home** - Stack vertically, readable text, images scale
- [ ] **Cars** - Single column grid, cards full width
- [ ] **Car Detail** - Stacked layout, image full width, specs readable
- [ ] **Compare** - Horizontal scroll for table, readable columns
- [ ] **Navbar** - Hamburger menu appears, collapses on click

### Tablet (iPad - 768px width)
- [ ] **Home** - 2 column grid, content readable
- [ ] **Cars** - 2 column grid, responsive spacing
- [ ] **Compare** - 2-3 columns visible, can scroll
- [ ] **Navbar** - Desktop layout or tablet menu

### Desktop (1920px width)
- [ ] **Home** - 4+ column grid, full hero visible
- [ ] **Cars** - 4 column grid, optimal spacing
- [ ] **Compare** - All columns visible, no scroll needed (unless many cars)
- [ ] **Navbar** - Full horizontal menu

---

## 🎨 9. Style & Color Scheme

- [ ] **Primary Color (#FF6B35)**
  - [ ] Buttons use this color
  - [ ] Links on hover highlight with this
  - [ ] Highlights and accents use this

- [ ] **Secondary Color (#004E89)**
  - [ ] Navbar background
  - [ ] Footer background (if present)
  - [ ] Badges/highlights

- [ ] **Neutral Colors**
  - [ ] Text on light background: Dark gray/black
  - [ ] Cards: White/light background
  - [ ] Borders: Light gray

- [ ] **Consistency**
  - [ ] All buttons same style
  - [ ] All input fields same style
  - [ ] All cards same style
  - [ ] Spacing consistent across pages

---

## ⚡ 10. Performance & Speed

- [ ] **Page Load Time**
  - [ ] Home page loads in < 3 seconds
  - [ ] Car listing loads in < 2 seconds
  - [ ] Car detail loads in < 2 seconds

- [ ] **Images**
  - [ ] All images load without "broken image" icon
  - [ ] AVIF format loads properly in modern browsers
  - [ ] Images don't cause layout shift

- [ ] **Interactions**
  - [ ] Buttons click immediately (no lag)
  - [ ] Filters responds instantly
  - [ ] No delays in page navigation

---

## ❌ 11. Error Handling

- [ ] **Network Error** - Disconnect internet temporarily
  - [ ] Show error message to user
  - [ ] Can retry the action

- [ ] **Invalid Routes** - Go to /invalid-page
  - [ ] Show 404 page or redirect to home
  - [ ] Error message clear

- [ ] **API Errors**
  - [ ] When backend endpoint fails, error shows
  - [ ] User can retry action
  - [ ] No blank screens or crashes

---

## 🔓 12. Logout & Session End

- [ ] **Click Logout**
  - [ ] Navbar shows "Sign In" link
  - [ ] Redirects to home page
  - [ ] localStorage token is cleared
  - [ ] User cannot access protected routes

- [ ] **Protected Routes After Logout**
  - [ ] Try to access /compare → Redirect to login
  - [ ] Try to access /admin/dashboard → Redirect to login
  - [ ] Try to access any car compare → Redirect to login

- [ ] **Login Again After Logout**
  - [ ] Can log in with same credentials
  - [ ] Session restores properly
  - [ ] Can access all routes again

---

## ✅ 13. Final Checks

- [ ] **Console Errors** - Open DevTools → Console
  - [ ] No red errors in console
  - [ ] No warnings related to React/API
  - [ ] Only info logs about token refresh

- [ ] **Network Tab** - DevTools → Network
  - [ ] API calls return 200 status (successful)
  - [ ] No failed requests (404, 500, etc.)
  - [ ] Token present in Authorization header on API calls

- [ ] **localStorage** - DevTools → Application → Storage → Local Storage
  - [ ] After login: Has `token` and `user` keys
  - [ ] After logout: Both keys cleared
  - [ ] Token refreshes work (new token stored)

- [ ] **Functionality Checklist**
  - [ ] Register page works
  - [ ] Login persists on refresh
  - [ ] Protected routes protected
  - [ ] Car browse works
  - [ ] Compare works
  - [ ] Logout works
  - [ ] Responsive design works

---

## 🐛 Bug Report Template

**If you find a bug, document it here:**

### Bug #1
- **Location:** [Page/Feature]
- **Steps to Reproduce:** 
  1. 
  2. 
  3. 
- **Expected Result:** 
- **Actual Result:** 
- **Browser/Device:** 
- **Severity:** (Critical/High/Medium/Low)

---

## 📊 Summary

**Total Tests:** 100+
**Completed:** ___/100+
**Passed:** ___
**Failed:** ___
**Issues Found:** ___

**Overall Status:** [ ] ✅ All Pass | [ ] ⚠️ Minor Issues | [ ] ❌ Critical Issues

---

**Notes:**
- Session persistence is THE most critical test - page refresh MUST keep user logged in
- All protected routes MUST redirect to login if not authenticated
- Colors MUST match the Tailwind config (#FF6B35 and #004E89)
- Mobile responsiveness MUST work on actual devices or browser DevTools mobile emulation
- All console MUST be clean (no errors)

---

**Tested by:** _______________  
**Date:** _______________  
**Status:** _______________
