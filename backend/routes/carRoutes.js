const express = require('express');
const {
  getAllCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getBrands,
  uploadImages,
  uploadBase64Images,
} = require('../controllers/carController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Public routes - more specific routes first
router.get('/brands', getBrands);
router.get('/', getAllCars);

// Admin routes - Image upload endpoints (more specific, before :id)
// Base64 upload (simpler, JSON-based)
router.post(
  '/upload-base64',
  authMiddleware,
  adminMiddleware,
  uploadBase64Images
);

// FormData/multipart upload (traditional)
router.post(
  '/upload-images',
  authMiddleware,
  adminMiddleware,
  upload.array('files', 5), // Max 5 files
  uploadImages
);

// Admin routes - CRUD operations (less specific, after upload routes)
router.post('/', authMiddleware, adminMiddleware, createCar);
router.put('/:id', authMiddleware, adminMiddleware, updateCar);
router.delete('/:id', authMiddleware, adminMiddleware, deleteCar);

// Get single car by ID (least specific, at the end)
router.get('/:id', getCarById);

module.exports = router;

