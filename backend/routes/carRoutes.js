const express = require('express');
const {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getBrands,
} = require('../controllers/carController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

// Public routes
router.get('/', getAllCars);
router.get('/brands', getBrands);
router.get('/:id', getCarById);

// Admin routes
router.post('/', authMiddleware, adminMiddleware, createCar);
router.put('/:id', authMiddleware, adminMiddleware, updateCar);
router.delete('/:id', authMiddleware, adminMiddleware, deleteCar);

module.exports = router;
