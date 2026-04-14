const User = require('../models/User');
const Car = require('../models/Car');
const Comparison = require('../models/Comparison');

exports.getDashboardStats = async (req, res, next) => {
  try {
    // Get total users
    const totalUsers = await User.countDocuments({ role: 'User' });

    // Get total cars
    const totalCars = await Car.countDocuments();

    // Get total comparisons
    const totalComparisons = await Comparison.countDocuments();

    // Get popular brands
    const popularBrands = await Car.aggregate([
      {
        $group: {
          _id: '$brand',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
      {
        $limit: 10,
      },
    ]);

    // Get most compared cars
    const mostCompared = await Comparison.aggregate([
      {
        $unwind: '$cars',
      },
      {
        $group: {
          _id: '$cars',
          comparisonCount: { $sum: 1 },
        },
      },
      {
        $sort: { comparisonCount: -1 },
      },
      {
        $limit: 10,
      },
      {
        $lookup: {
          from: 'cars',
          localField: '_id',
          foreignField: '_id',
          as: 'carDetails',
        },
      },
      {
        $unwind: '$carDetails',
      },
      {
        $project: {
          carId: '$_id',
          carName: '$carDetails.name',
          brand: '$carDetails.brand',
          comparisonCount: 1,
        },
      },
    ]);

    // Get price statistics
    const priceStats = await Car.aggregate([
      {
        $group: {
          _id: null,
          minPrice: { $min: '$price' },
          maxPrice: { $max: '$price' },
          avgPrice: { $avg: '$price' },
        },
      },
    ]);

    // Get fuel type distribution
    const fuelDistribution = await Car.aggregate([
      {
        $group: {
          _id: '$fuelType',
          count: { $sum: 1 },
        },
      },
      {
        $sort: { count: -1 },
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalCars,
          totalComparisons,
        },
        popularBrands: popularBrands.map((b) => ({
          brand: b._id,
          carCount: b.count,
        })),
        mostCompared,
        priceStats: priceStats[0] || {
          minPrice: 0,
          maxPrice: 0,
          avgPrice: 0,
        },
        fuelDistribution: fuelDistribution.map((f) => ({
          type: f._id,
          count: f.count,
        })),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get all users (Admin only)
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'User' }).select('-password');

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    next(error);
  }
};
