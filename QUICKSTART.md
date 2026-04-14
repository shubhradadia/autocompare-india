# Quick Start Guide - AutoCompare India

## ⚡ 5-Minute Setup

### Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Ensure MongoDB is running on localhost:27017
# If using MongoDB Atlas, update MONGO_URI in .env

# Start backend server
npm run dev
```

**Backend runs on:** `http://localhost:5000`

### Step 2: Frontend Setup (2 minutes)

```bash
# In a new terminal, navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

**Frontend runs on:** `http://localhost:3000`

### Step 3: Test the Application (1 minute)

1. Open `http://localhost:3000` in your browser
2. Click "Login"
3. Use demo credentials:
   - **User:** `user@example.com` / `password123`
   - **Admin:** `admin@example.com` / `password123`
4. Explore the application!

---

## 🧭 Navigation Guide

### For Regular Users

1. **Home Page** (`/`)
   - View featured cars
   - Learn about features

2. **Browse Cars** (`/cars`)
   - Search and filter cars
   - View car details

3. **Car Details** (`/cars/:id`)
   - See complete specifications
   - Add to comparison

4. **Compare** (`/compare`)
   - View selected cars
   - Generate comparison report
   - See recommendations

### For Admins

1. **Admin Dashboard** (`/admin/dashboard`)
   - View platform statistics
   - See popular brands
   - Track comparisons

2. **Add Car** (`/admin/add-car`)
   - Fill in car details
   - Add features, pros, cons

3. **Edit Car** (`/admin/cars/:id/edit`)
   - Update car information

---

## 📂 Project Structure Overview

```
backend/
├── server.js              # Main entry point
├── config/
│   └── database.js        # MongoDB connection
├── models/                # Data models (User, Car, Comparison)
├── controllers/           # Business logic
├── routes/                # API endpoints
└── middleware/            # Auth & error handling

frontend/
├── index.html             # Entry HTML
├── src/
│   ├── main.jsx           # React entry point
│   ├── App.jsx            # Main app component
│   ├── pages/             # Page components
│   ├── components/        # Reusable components
│   ├── context/           # State management
│   ├── utils/             # Utility functions
│   └── styles/            # CSS
└── vite.config.js         # Vite configuration
```

---

## 🔑 Key Features to Try

### 1. Search & Filter
- Go to "Browse Cars"
- Use filters: Brand, Fuel Type, Price Range, Body Type
- Test search by car name

### 2. Side-by-Side Comparison
- Click "Add" button on 2+ cars
- Go to "My Comparisons"
- Click "Generate Comparison Report"
- View pros, cons, recommendations

### 3. Admin Dashboard
- Login as admin
- Navigate to "Admin Dashboard"
- View statistics and analytics
- Add new cars
- Edit existing cars

### 4. User Authentication
- Register new account
- Test login/logout
- Check password hashing (never plain text in DB)

---

## 🛠️ Development Commands

### Backend
```bash
cd backend

# Development with auto-reload
npm run dev

# Production
npm start
```

### Frontend
```bash
cd frontend

# Development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🐛 Common Issues & Solutions

### Issue: "MongoDB connection failed"
**Solution:**
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas connection string
- Update MONGO_URI in backend/.env

### Issue: "Cannot POST /api/auth/login"
**Solution:**
- Ensure backend is running on port 5000
- Check backend terminal for errors
- Verify API URL in frontend/.env

### Issue: "Port already in use"
**Solution:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Issue: "CORS error"
**Solution:**
- Ensure backend is running first
- Check CORS configuration in backend/server.js
- Verify VITE_API_BASE_URL in frontend/.env

---

## 📝 Environment Variables Quick Reference

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/autocompare-india
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🎯 Next Steps After Setup

1. **Explore the Code:**
   - Review backend controllers
   - Understand Context API in frontend
   - Check API routes

2. **Customize:**
   - Change color scheme in `tailwind.config.js`
   - Add more car brands in models
   - Extend features list

3. **Add Data:**
   - Use admin panel to add real car data
   - Test filters with various combinations
   - Create comparisons

4. **Deploy:**
   - Backend: Heroku, Railway, or AWS
   - Frontend: Vercel, Netlify, or AWS
   - Database: MongoDB Atlas

---

## 📚 Additional Resources

- **React Documentation:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com
- **MongoDB:** https://www.mongodb.com
- **Express.js:** https://expressjs.com
- **Vite:** https://vitejs.dev

---

## 🚀 You're Ready!

Start the servers and begin exploring AutoCompare India!

If you encounter any issues, check the README.md or API_DOCUMENTATION.md files for more detailed information.

**Happy Development! 🎉**
