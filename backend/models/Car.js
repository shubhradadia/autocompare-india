const mongoose = require('mongoose');

const carSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a car name'],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'Please provide a brand'],
      enum: [
        'Maruti',
        'Hyundai',
        'Tata',
        'Mahindra',
        'Honda',
        'Toyota',
        'Skoda',
        'Volkswagen',
        'Kia',
        'MG',
        'Citroen',
        'Renault',
        'Force',
        'Jeep',
        'BMW',
        'Mercedes',
        'Audi',
        'Lamborghini',
        'Ferrari',
      ],
      index: true,
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: [0, 'Price cannot be negative'],
      index: true,
    },
    fuelType: {
      type: String,
      required: [true, 'Please provide fuel type'],
      enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'],
      index: true,
    },
    transmission: {
      type: String,
      required: [true, 'Please provide transmission type'],
      enum: ['Manual', 'Automatic'],
    },
    mileage: {
      type: String,
      required: [true, 'Please provide mileage'],
      trim: true,
    },
    engine: {
      type: String,
      required: [true, 'Please provide engine details'],
      trim: true,
    },
    seatingCapacity: {
      type: Number,
      required: [true, 'Please provide seating capacity'],
      min: [2, 'Minimum 2 seats required'],
      max: [8, 'Maximum 8 seats allowed'],
    },
    bodyType: {
      type: String,
      required: [true, 'Please provide body type'],
      enum: ['SUV', 'Sedan', 'Hatchback', 'MUV', 'Coupe', 'Convertible'],
      index: true,
    },
    features: {
      type: [String],
      default: [],
    },
    pros: {
      type: [String],
      default: [],
    },
    cons: {
      type: [String],
      default: [],
    },
    images: {
      type: [String],
      default: [],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for commonly searched fields
carSchema.index({ brand: 1, price: 1 });
carSchema.index({ fuelType: 1, bodyType: 1 });

module.exports = mongoose.model('Car', carSchema);
