# AutoCompare India - Car Comparison Platform

A modern MERN stack application for comparing cars in India. Users can search, filter, and compare multiple cars side-by-side to make informed purchasing decisions.

## 🌟 Features

### User Features
- **Car Search & Filtering**: Search cars by brand, price range, fuel type, body type
- **Detailed Car Information**: View comprehensive specifications, features, pros & cons
- **Side-by-Side Comparison**: Compare 2 or more cars simultaneously
- **Smart Recommendations**: AI-powered best car suggestions based on price, mileage, features
- **Comparison History**: Save and view past comparisons
- **User Authentication**: Secure JWT-based authentication
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

### Admin Features
- **Dashboard Analytics**: View platform statistics and insights
- **Car Management**: Add, edit, delete cars
- **User Management**: View all registered users
- **Popular Brands Analytics**: Track most popular car brands
- **Comparison Analytics**: See which cars are most compared
- **Fuel Type Distribution**: Monitor fuel type preferences

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing, Helmet for HTTP headers

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: React Context API
- **Styling**: Tailwind CSS
- **UI Icons**: Lucide React
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

## 📁 Project Structure

```
autocompare-india/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── carController.js
│   │   ├── comparisonController.js
│   │   └── adminController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Car.js
│   │   └── Comparison.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── carRoutes.js
│   │   ├── comparisonRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── CarCard.jsx
│   │   │   ├── CarFilter.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── CompareContext.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── CarListing.jsx
│   │   │   ├── CarDetail.jsx
│   │   │   ├── Compare.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   └── CarForm.jsx
│   │   ├── utils/
│   │   │   └── apiClient.js
│   │   ├── styles/
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create `.env` file (already provided)
   - Update MongoDB URI if needed
   - Ensure JWT_SECRET is set

   ```env
   MONGO_URI=mongodb://localhost:27017/autocompare-india
   JWT_SECRET=your_jwt_secret_key_autocompare_india_2024
   JWT_EXPIRE=7d
   PORT=5000
   NODE_ENV=development
   BCRYPT_ROUNDS=10
   ```

4. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

5. **Seed initial data (Optional)**
   ```bash
   npm run seed
   ```

6. **Start the server**
   ```bash
   npm run dev
   ```

   Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - `.env` file is already provided
   - Update API URL if backend is on different address

   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

   Frontend runs on `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Cars
- `GET /api/cars` - Get all cars with filters
- `GET /api/cars?brand=Maruti&fuelType=Petrol&bodyType=SUV` - Filter cars
- `GET /api/cars?priceMin=500000&priceMax=1000000` - Filter by price
- `GET /api/cars/:id` - Get single car details
- `GET /api/cars/brands` - Get all brands
- `POST /api/cars` - Add new car (Admin only)
- `PUT /api/cars/:id` - Update car (Admin only)
- `DELETE /api/cars/:id` - Delete car (Admin only)

### Comparison
- `POST /api/compare` - Create comparison (requires auth)
  ```json
  {
    "carIds": ["car_id_1", "car_id_2", "car_id_3"]
  }
  ```
- `GET /api/compare` - Get user's comparisons (requires auth)
- `GET /api/compare/:id` - Get single comparison (requires auth)

### Admin
- `GET /api/admin/dashboard/stats` - Get dashboard stats (Admin only)
- `GET /api/admin/users` - Get all users (Admin only)

## 🧪 Demo Credentials

### Regular User
- Email: `user@example.com`
- Password: `password123`

### Admin User
- Email: `admin@example.com`
- Password: `password123`

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface similar to CarDekho and ZigWheels
- **Color Scheme**:
  - Primary: Orange (#FF6B35)
  - Secondary: Dark Blue (#004E89)
  - Success: Green (#06A77D)
  - Warning: Amber (#F77F00)
  - Danger: Red (#D62828)

- **Responsive Layout**: Mobile-first design approach
- **Interactive Components**: Smooth transitions and hover effects
- **Toast Notifications**: User-friendly feedback messages
- **Protected Routes**: Role-based access control

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcryptjs with 10 salt rounds
- **CORS**: Properly configured cross-origin requests
- **Helmet.js**: HTTP header security
- **Input Validation**: Server-side validation on all inputs
- **Error Handling**: Comprehensive error messages without exposing sensitive info

## 📊 Database Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (Admin/User),
  createdAt: Date,
  updatedAt: Date
}
```

### Car
```javascript
{
  name: String,
  brand: String,
  price: Number,
  fuelType: String,
  transmission: String,
  mileage: String,
  engine: String,
  seatingCapacity: Number,
  bodyType: String,
  features: [String],
  pros: [String],
  cons: [String],
  images: [String],
  rating: Number,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Comparison
```javascript
{
  userId: ObjectId (ref: User),
  cars: [ObjectId] (ref: Car),
  summary: {
    bestOverall: { carId, reason },
    bestPrice: { carId, price },
    bestMileage: { carId, mileage },
    bestFeatures: { carId, featureCount },
    similarities: [String],
    differences: [{ category, details }]
  },
  createdAt: Date
}
```

## 🚦 Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

Then open your browser and go to `http://localhost:3000`

## 🔧 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Error
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify MongoDB URI format

### CORS Error
- Ensure backend is running on port 5000
- Check CORS configuration in `server.js`
- Verify API base URL in frontend `.env`

### Token Expired
- Clear localStorage and login again
- Token expires after 7 days by default

## 📝 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/autocompare-india
JWT_SECRET=your_jwt_secret_key_autocompare_india_2024
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
BCRYPT_ROUNDS=10
```

### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 🎯 Future Enhancements

- [ ] Email notifications for comparisons
- [ ] User reviews and ratings
- [ ] Advanced AI recommendations
- [ ] Payment integration for booking
- [ ] Real-time car inventory
- [ ] Social sharing features
- [ ] Wishlist functionality
- [ ] EMI calculator
- [ ] Insurance calculator
- [ ] Dealer location finder

## 📄 License

MIT License - feel free to use this project for learning and development purposes.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For issues and support, please open an issue in the repository or contact the development team.

---

**Happy Coding! 🚗**
