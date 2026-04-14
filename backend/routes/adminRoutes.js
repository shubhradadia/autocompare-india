const express = require('express');
const { getDashboardStats, getAllUsers } = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Protected admin routes
router.get('/dashboard/stats', authMiddleware, adminMiddleware, getDashboardStats);
router.get('/users', authMiddleware, adminMiddleware, getAllUsers);

module.exports = router;
