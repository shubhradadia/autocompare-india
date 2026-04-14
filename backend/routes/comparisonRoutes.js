const express = require('express');
const {
  createComparison,
  getComparison,
  getUserComparisons,
} = require('../controllers/comparisonController');
const { authMiddleware } = require('../middleware/auth');

const router = express.Router();

// Protected routes
router.post('/', authMiddleware, createComparison);
router.get('/', authMiddleware, getUserComparisons);
router.get('/:id', authMiddleware, getComparison);

module.exports = router;
