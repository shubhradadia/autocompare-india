import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Fuel, Gauge, Zap, Users, Heart } from 'lucide-react';
import apiClient from '../utils/apiClient';
import { useCompare } from '../context/CompareContext';
import toast from 'react-hot-toast';

const CarDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addCar, removeCar, selectedCars } = useCompare();
  const isSelected = selectedCars.some((c) => c._id === id);

  useEffect(() => {
    fetchCar();
  }, [id]);

  const fetchCar = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get(`/cars/${id}`);
      setCar(response.data.data);
    } catch (error) {
      console.error('Error fetching car:', error);
      toast.error('Failed to load car details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCompare = () => {
    if (isSelected) {
      removeCar(id);
      toast.success('Removed from comparison');
    } else {
      addCar(car);
      toast.success('Added to comparison');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-600">Loading car details...</p>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-600">Car not found</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/cars')}
          className="flex items-center gap-2 text-primary hover:text-orange-600 mb-6 font-semibold"
        >
          <ChevronLeft size={24} />
          Back to Cars
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Image Section */}
          <div className="lg:col-span-2">
            <div className="card p-6 mb-6">
              {car.images && car.images[0] ? (
                <img
                  src={car.images[0]}
                  alt={car.name}
                  className="w-full h-96 object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/600x400?text=${car.name}`;
                  }}
                />
              ) : (
                <div className="w-full h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-gray-500 text-center">
                    <Zap size={48} className="mx-auto mb-2" />
                    <p>No image available</p>
                  </div>
                </div>
              )}
            </div>

            {/* Specifications */}
            <div className="card p-6 mb-6">
              <h2 className="text-2xl font-bold text-secondary mb-6">
                Specifications
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-secondary mb-4">
                    Engine & Performance
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Zap className="text-primary" size={20} />
                      <div>
                        <p className="text-sm text-gray-500">Engine</p>
                        <p className="font-semibold">{car.engine}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Gauge className="text-primary" size={20} />
                      <div>
                        <p className="text-sm text-gray-500">Mileage</p>
                        <p className="font-semibold">{car.mileage}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Fuel className="text-primary" size={20} />
                      <div>
                        <p className="text-sm text-gray-500">Fuel Type</p>
                        <p className="font-semibold">{car.fuelType}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-secondary mb-4">
                    Comfort & Safety
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users className="text-primary" size={20} />
                      <div>
                        <p className="text-sm text-gray-500">Seating Capacity</p>
                        <p className="font-semibold">{car.seatingCapacity} seats</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Body Type</p>
                      <p className="font-semibold">{car.bodyType}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Transmission</p>
                      <p className="font-semibold">{car.transmission}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            {car.features && car.features.length > 0 && (
              <div className="card p-6 mb-6">
                <h2 className="text-2xl font-bold text-secondary mb-4">
                  Features
                </h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {car.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg"
                    >
                      <span className="text-primary">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Pros & Cons */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {car.pros && car.pros.length > 0 && (
                <div className="card p-6">
                  <h2 className="text-xl font-bold text-success mb-4">Pros</h2>
                  <ul className="space-y-2">
                    {car.pros.map((pro, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-success text-xl font-bold">+</span>
                        <span className="text-gray-700">{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {car.cons && car.cons.length > 0 && (
                <div className="card p-6">
                  <h2 className="text-xl font-bold text-danger mb-4">Cons</h2>
                  <ul className="space-y-2">
                    {car.cons.map((con, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-danger text-xl font-bold">−</span>
                        <span className="text-gray-700">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Description */}
            {car.description && (
              <div className="card p-6">
                <h2 className="text-2xl font-bold text-secondary mb-4">
                  About This Car
                </h2>
                <p className="text-gray-700 leading-relaxed">{car.description}</p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-24">
              <h2 className="text-3xl font-bold text-secondary mb-2">
                {car.name}
              </h2>
              <p className="text-gray-500 mb-6">{car.brand}</p>

              {/* Rating */}
              {car.rating > 0 && (
                <div className="mb-6 pb-6 border-b">
                  <p className="text-sm text-gray-500 mb-2">User Rating</p>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold text-warning">
                      {car.rating}
                    </span>
                    <span className="text-gray-500">/ 5.0</span>
                  </div>
                </div>
              )}

              {/* Price */}
              <div className="mb-6 pb-6 border-b">
                <p className="text-sm text-gray-500 mb-2">Starting Price</p>
                <p className="price-tag">
                  ₹{(car.price / 100000).toFixed(2)}L
                </p>
              </div>

              {/* Buttons */}
              <div className="space-y-3">
                <button
                  onClick={handleAddToCompare}
                  className={`w-full py-3 font-bold rounded-lg transition-colors flex items-center justify-center gap-2 ${
                    isSelected
                      ? 'bg-primary text-white'
                      : 'border-2 border-primary text-primary hover:bg-primary hover:text-white'
                  }`}
                >
                  <Heart size={20} fill={isSelected ? 'white' : 'none'} />
                  {isSelected ? 'Remove from Compare' : 'Add to Compare'}
                </button>
                <button className="w-full py-3 bg-secondary text-white font-bold rounded-lg hover:bg-blue-900 transition-colors">
                  Contact Dealer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
