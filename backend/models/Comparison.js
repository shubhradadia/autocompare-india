const mongoose = require('mongoose');

const comparisonSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    cars: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Car',
        required: true,
      },
    ],
    summary: {
      bestOverall: {
        carId: mongoose.Schema.Types.ObjectId,
        reason: String,
      },
      bestPrice: {
        carId: mongoose.Schema.Types.ObjectId,
        price: Number,
      },
      bestMileage: {
        carId: mongoose.Schema.Types.ObjectId,
        mileage: String,
      },
      bestFeatures: {
        carId: mongoose.Schema.Types.ObjectId,
        featureCount: Number,
      },
      similarities: [String],
      differences: [
        {
          category: String,
          details: String,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Comparison', comparisonSchema);
