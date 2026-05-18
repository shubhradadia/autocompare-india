import React from 'react';
import { Heart, Star, Zap } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import toast from 'react-hot-toast';

const CarCard = ({ car, onSelect }) => {
  const { selectedCars, addCar, removeCar, isMaxCapacity } = useCompare();
  const isSelected = selectedCars.some((c) => c._id === car._id);
  const canAddMore = !isMaxCapacity || isSelected;

  const handleCompareToggle = () => {
    if (isSelected) {
      removeCar(car._id);
    } else {
      if (isMaxCapacity) {
        toast.error('Maximum 3 cars can be compared. Please remove a car first.');
        return;
      }
      addCar(car);
    }
  };

  return (
    <div className="card">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center overflow-hidden">
        {car.images && car.images[0] ? (
          <img
            src={car.images[0]}
            alt={car.name}
            className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              e.target.src = `https://via.placeholder.com/600x400?text=${car.name}`;
            }}
          />
        ) : (
          <div className="text-gray-400 text-center">
            <Zap size={48} className="mx-auto mb-2" />
            <p>No image available</p>
          </div>
        )}
        <div className="absolute top-4 right-4">
          <button
            onClick={handleCompareToggle}
            className={`p-2 rounded-full transition-all ${
              isSelected
                ? 'bg-primary text-white'
                : 'bg-white text-gray-400 hover:text-primary'
            }`}
          >
            <Heart size={20} fill={isSelected ? 'white' : 'none'} />
          </button>
        </div>
        {car.rating > 0 && (
          <div className="absolute top-4 left-4 bg-white rounded-lg px-3 py-1 flex items-center gap-1 shadow-md">
            <Star size={16} className="text-warning fill-warning" />
            <span className="font-semibold text-sm">{car.rating}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-2">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            {car.brand}
          </p>
          <h3 className="text-xl font-bold text-secondary mb-1">{car.name}</h3>
        </div>

        {/* Key Details */}
        <div className="grid grid-cols-2 gap-2 mb-4 text-sm text-gray-600">
          <div>
            <p className="text-xs text-gray-500">Mileage</p>
            <p className="font-semibold">{car.mileage}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Fuel Type</p>
            <p className="font-semibold">{car.fuelType}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Transmission</p>
            <p className="font-semibold">{car.transmission}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Seating</p>
            <p className="font-semibold">{car.seatingCapacity}</p>
          </div>
        </div>

        {/* Price */}
        <div className="border-t pt-4 mb-4">
          <p className="text-xs text-gray-500 mb-1">Starting Price</p>
          <p className="price-tag">₹{(car.price / 100000).toFixed(2)}L</p>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onSelect && onSelect(car._id)}
            className="flex-1 px-4 py-2 bg-secondary text-white font-semibold rounded-lg hover:bg-blue-900 transition-colors text-sm"
          >
            View Details
          </button>
          <button
            onClick={handleCompareToggle}
            disabled={!canAddMore}
            title={!canAddMore ? 'Maximum 3 cars can be compared' : ''}
            className={`flex-1 px-4 py-2 font-semibold rounded-lg transition-colors text-sm ${
              isSelected
                ? 'bg-primary text-white'
                : canAddMore
                ? 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                : 'border-2 border-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isSelected ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
