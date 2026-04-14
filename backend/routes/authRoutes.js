const express = require('express');
const { 
  register, 
  login, 
  getProfile, 
  verifyToken, 
  refreshToken, 
  logout 
} = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/verify-token', verifyToken);
router.post('/refresh-token', refreshToken);

// Protected routes
router.get('/profile', authMiddleware, getProfile);
router.post('/logout', authMiddleware, logout);

module.exports = router;
