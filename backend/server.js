require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/database');

// Import routes
const authRoutes = require('./routes/authRoutes');
const carRoutes = require('./routes/carRoutes');
const comparisonRoutes = require('./routes/comparisonRoutes');
const adminRoutes = require('./routes/adminRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from public folder
app.use(express.static('public'));

// Routes
console.log('[SERVER] Registering routes...');
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
console.log('[SERVER] Car routes registered. Checking upload-images route...');
app.use('/api/compare', comparisonRoutes);
app.use('/api/admin', adminRoutes);

// Log all registered routes for debugging
app.use((req, res, next) => {
  if (req.path === '/debug-routes' && req.query.key === 'debug123') {
    const routes = [];
    app._router.stack.forEach(middleware => {
      if (middleware.route) {
        routes.push(middleware.route);
      } else if (middleware.name === 'router') {
        middleware.handle.stack.forEach(handler => {
          if (handler.route) {
            routes.push(handler.route);
          }
        });
      }
    });
    return res.json({ routes: routes.map(r => ({ path: r.path, methods: Object.keys(r.methods) })) });
  }
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handler middleware
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
