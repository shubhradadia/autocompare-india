const Car = require('../models/Car');

// Get all cars with filters and pagination
exports.getAllCars = async (req, res, next) => {
  try {
    const { brand, priceMin, priceMax, fuelType, bodyType, search, page = 1, limit = 10 } = req.query;

    let filter = {};

    if (brand) filter.brand = brand;
    if (fuelType) filter.fuelType = fuelType;
    if (bodyType) filter.bodyType = bodyType;

    if (priceMin || priceMax) {
      filter.price = {};
      if (priceMin) filter.price.$gte = parseInt(priceMin);
      if (priceMax) filter.price.$lte = parseInt(priceMax);
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
      ];
    }

    // Pagination logic
    const pageNum = Math.max(1, parseInt(page) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit) || 10)); // Cap at 50, min 1
    const skip = (pageNum - 1) * limitNum;

    // Get total count for pagination info
    const totalCount = await Car.countDocuments(filter);
    const totalPages = Math.ceil(totalCount / limitNum);

    const cars = await Car.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum);

    res.status(200).json({
      success: true,
      count: cars.length,
      totalCount: totalCount,
      page: pageNum,
      limit: limitNum,
      totalPages: totalPages,
      data: cars,
    });
  } catch (error) {
    next(error);
  }
};

// Get single car by ID
exports.getCarById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const car = await Car.findById(id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    res.status(200).json({
      success: true,
      data: car,
    });
  } catch (error) {
    next(error);
  }
};

// Create car (Admin only)
exports.createCar = async (req, res, next) => {
  try {
    const {
      name,
      brand,
      price,
      fuelType,
      transmission,
      mileage,
      engine,
      seatingCapacity,
      bodyType,
      features,
      pros,
      cons,
      images,
      rating,
      description,
    } = req.body;

    // Validation
    if (
      !name ||
      !brand ||
      !price ||
      !fuelType ||
      !transmission ||
      !mileage ||
      !engine ||
      !seatingCapacity ||
      !bodyType
    ) {
      return res.status(400).json({
        success: false,
        message: 'All required fields must be provided',
      });
    }

    const car = await Car.create({
      name,
      brand,
      price,
      fuelType,
      transmission,
      mileage,
      engine,
      seatingCapacity,
      bodyType,
      features: features || [],
      pros: pros || [],
      cons: cons || [],
      images: images || [],
      rating: rating || 0,
      description: description || '',
    });

    res.status(201).json({
      success: true,
      message: 'Car created successfully',
      data: car,
    });
  } catch (error) {
    next(error);
  }
};

// Update car (Admin only)
exports.updateCar = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const car = await Car.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Car updated successfully',
      data: car,
    });
  } catch (error) {
    next(error);
  }
};

// Delete car (Admin only)
exports.deleteCar = async (req, res, next) => {
  try {
    const { id } = req.params;

    const car = await Car.findByIdAndDelete(id);

    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Car deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// Get all brands
exports.getBrands = async (req, res, next) => {
  try {
    const brands = await Car.distinct('brand');

    res.status(200).json({
      success: true,
      data: brands.sort(),
    });
  } catch (error) {
    next(error);
  }
};

// Upload car images (Admin only)
exports.uploadImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded',
      });
    }

    // Get image paths relative to public folder
    const imagePaths = req.files.map(file => `/images/cars/${file.filename}`);

    res.status(200).json({
      success: true,
      message: 'Images uploaded successfully',
      data: imagePaths,
    });
  } catch (error) {
    // Clean up uploaded files if error occurs
    if (req.files && req.files.length > 0) {
      const fs = require('fs');
      const path = require('path');
      req.files.forEach(file => {
        const filePath = path.join(__dirname, '../public/images/cars', file.filename);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      });
    }
    next(error);
  }
};

// Upload base64 images (Admin only) - Alternative endpoint
exports.uploadBase64Images = async (req, res, next) => {
  try {
    const { images } = req.body;

    if (!images || !Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No images provided. Send array of { data: base64, filename: name }',
      });
    }

    const fs = require('fs');
    const path = require('path');
    const imagesDir = path.join(__dirname, '../public/images/cars');

    // Ensure directory exists
    if (!fs.existsSync(imagesDir)) {
      fs.mkdirSync(imagesDir, { recursive: true });
    }

    const uploadedPaths = [];

    for (const image of images) {
      try {
        const { data, filename } = image;

        if (!data || !filename) {
          continue;
        }

        // Validate filename
        if (filename.includes('..') || filename.includes('/')) {
          continue;
        }

        // Remove data URL prefix if present
        const base64Data = data.replace(/^data:image\/\w+;base64,/, '');

        // Generate unique filename
        const ext = path.extname(filename);
        const uniqueFilename = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}${ext}`;
        const filePath = path.join(imagesDir, uniqueFilename);

        // Convert base64 to buffer and save
        const buffer = Buffer.from(base64Data, 'base64');
        fs.writeFileSync(filePath, buffer);

        uploadedPaths.push(`/images/cars/${uniqueFilename}`);
      } catch (err) {
        console.error('Error processing image:', err.message);
      }
    }

    if (uploadedPaths.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Failed to upload any images',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Images uploaded successfully',
      data: uploadedPaths,
    });
  } catch (error) {
    next(error);
  }
};

