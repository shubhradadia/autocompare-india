const Comparison = require('../models/Comparison');
const Car = require('../models/Car');

// Generate comparison report
exports.createComparison = async (req, res, next) => {
  try {
    const { carIds } = req.body;
    const userId = req.user.userId;

    // Validation
    if (!carIds || carIds.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'At least 2 cars must be selected for comparison',
      });
    }

    // Fetch all cars
    const cars = await Car.find({ _id: { $in: carIds } });

    if (cars.length !== carIds.length) {
      return res.status(404).json({
        success: false,
        message: 'One or more cars not found',
      });
    }

    // Generate comparison summary
    const summary = generateComparisonSummary(cars);

    // Create comparison record
    const comparison = await Comparison.create({
      userId,
      cars: carIds,
      summary,
    });

    const populatedComparison = await Comparison.findById(comparison._id)
      .populate('cars')
      .populate('userId', 'name email');

    res.status(201).json({
      success: true,
      message: 'Comparison created successfully',
      data: populatedComparison,
    });
  } catch (error) {
    next(error);
  }
};

// Get comparison by ID
exports.getComparison = async (req, res, next) => {
  try {
    const { id } = req.params;

    const comparison = await Comparison.findById(id)
      .populate('cars')
      .populate('userId', 'name email');

    if (!comparison) {
      return res.status(404).json({
        success: false,
        message: 'Comparison not found',
      });
    }

    res.status(200).json({
      success: true,
      data: comparison,
    });
  } catch (error) {
    next(error);
  }
};

// Get user comparisons
exports.getUserComparisons = async (req, res, next) => {
  try {
    const userId = req.user.userId;

    const comparisons = await Comparison.find({ userId })
      .populate('cars')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comparisons.length,
      data: comparisons,
    });
  } catch (error) {
    next(error);
  }
};

// Helper function to generate comparison summary
const generateComparisonSummary = (cars) => {
  const summary = {
    bestOverall: null,
    bestPrice: { carId: cars[0]._id, price: cars[0].price },
    bestMileage: { carId: cars[0]._id, mileage: cars[0].mileage },
    bestFeatures: { carId: cars[0]._id, featureCount: cars[0].features.length },
    similarities: [],
    differences: [],
  };

  // Find best price
  let minPrice = cars[0].price;
  let bestPriceIdx = 0;
  cars.forEach((car, idx) => {
    if (car.price < minPrice) {
      minPrice = car.price;
      bestPriceIdx = idx;
    }
  });
  summary.bestPrice = { carId: cars[bestPriceIdx]._id, price: cars[bestPriceIdx].price };

  // Find best features
  let maxFeatures = 0;
  let bestFeaturesIdx = 0;
  cars.forEach((car, idx) => {
    if (car.features.length > maxFeatures) {
      maxFeatures = car.features.length;
      bestFeaturesIdx = idx;
    }
  });
  summary.bestFeatures = {
    carId: cars[bestFeaturesIdx]._id,
    featureCount: cars[bestFeaturesIdx].features.length,
  };

  // Find best mileage (highest is better)
  let bestMileageIdx = 0;
  cars.forEach((car, idx) => {
    const currentMileage = parseFloat(car.mileage);
    const bestMileage = parseFloat(cars[bestMileageIdx].mileage);
    if (currentMileage > bestMileage) {
      bestMileageIdx = idx;
    }
  });
  summary.bestMileage = {
    carId: cars[bestMileageIdx]._id,
    mileage: cars[bestMileageIdx].mileage,
  };

  // Find similarities
  if (cars.length >= 2) {
    const fuelTypes = cars.map((c) => c.fuelType);
    if (fuelTypes.every((f) => f === fuelTypes[0])) {
      summary.similarities.push(`All cars use ${fuelTypes[0]} fuel`);
    }

    const transmissions = cars.map((c) => c.transmission);
    if (transmissions.every((t) => t === transmissions[0])) {
      summary.similarities.push(`All cars have ${transmissions[0]} transmission`);
    }

    const bodyTypes = cars.map((c) => c.bodyType);
    if (bodyTypes.every((b) => b === bodyTypes[0])) {
      summary.similarities.push(`All cars are ${bodyTypes[0]}`);
    }
  }

  // Find differences
  const priceRange = Math.max(...cars.map((c) => c.price)) - Math.min(...cars.map((c) => c.price));
  if (priceRange > 500000) {
    summary.differences.push({
      category: 'Price',
      details: `Price difference of ₹${priceRange.toLocaleString('en-IN')} between cheapest and most expensive`,
    });
  }

  const seatingCapacities = cars.map((c) => c.seatingCapacity);
  if (new Set(seatingCapacities).size > 1) {
    summary.differences.push({
      category: 'Seating',
      details: `Seating capacity ranges from ${Math.min(...seatingCapacities)} to ${Math.max(...seatingCapacities)} seats`,
    });
  }

  // Determine best overall
  const scores = cars.map((car, idx) => {
    let score = 0;
    if (idx === bestPriceIdx) score += 2;
    if (idx === bestFeaturesIdx) score += 2;
    if (idx === bestMileageIdx) score += 1;
    return score;
  });

  const bestOverallIdx = scores.indexOf(Math.max(...scores));
  summary.bestOverall = {
    carId: cars[bestOverallIdx]._id,
    reason: `Best combination of price, features, and mileage`,
  };

  return summary;
};
