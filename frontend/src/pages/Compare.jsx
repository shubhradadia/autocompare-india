import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Zap, Gauge, Fuel, Users, Trophy } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { useAuth } from '../context/AuthContext';
import apiClient from '../utils/apiClient';
import toast from 'react-hot-toast';

const Compare = () => {
  const navigate = useNavigate();
  const { selectedCars, removeCar, clearSelection } = useCompare();
  const { isAuthenticated } = useAuth();
  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!isAuthenticated) {
      toast.error('Please login to compare cars');
      navigate('/login');
      return;
    }

    if (selectedCars.length < 2) {
      toast.error('Please select at least 2 cars to compare');
      return;
    }

    if (selectedCars.length > 3) {
      toast.error('Maximum 3 cars can be compared at once');
      return;
    }

    try {
      setLoading(true);
      const carIds = selectedCars.map((car) => car._id);
      const response = await apiClient.post('/compare', { carIds });
      setComparison(response.data.data);
      toast.success('Comparison created successfully');
    } catch (error) {
      console.error('Error creating comparison:', error);
      toast.error('Failed to create comparison');
    } finally {
      setLoading(false);
    }
  };

  if (selectedCars.length === 0 && !comparison) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card p-12 text-center">
            <p className="text-2xl font-bold text-secondary mb-4">
              No cars selected for comparison
            </p>
            <p className="text-gray-600 mb-8">
              Go to the cars page and select 2 or more cars to compare them
              side-by-side
            </p>
            <button
              onClick={() => navigate('/cars')}
              className="btn-primary"
            >
              Browse Cars
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (comparison && comparison.cars) {
    const cars = comparison.cars;
    const summary = comparison.summary;

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-secondary mb-8">
            Compare Cars
          </h1>

          {/* Best Overall */}
          {summary.bestOverall && (
            <div className="card p-6 mb-8 border-2 border-primary">
              <div className="flex items-center gap-3 mb-4">
                <Trophy className="text-primary" size={32} />
                <div>
                  <p className="text-sm text-gray-500">Recommended Choice</p>
                  <h2 className="text-2xl font-bold text-secondary">
                    {cars.find((c) => c._id === summary.bestOverall.carId)?.name}
                  </h2>
                </div>
              </div>
              <p className="text-gray-700">{summary.bestOverall.reason}</p>
            </div>
          )}

          {/* Comparison Table */}
          <div className="card overflow-hidden mb-8">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary text-white">
                    <th className="px-6 py-4 text-left font-semibold">Spec</th>
                    {cars.map((car) => (
                      <th key={car._id} className="px-6 py-4 text-center font-semibold">
                        {car.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {/* Price */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">Price (₹)</td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        <p className="price-tag text-lg">
                          {(car.price / 100000).toFixed(2)}L
                        </p>
                        {summary.bestPrice.carId === car._id && (
                          <p className="text-success text-xs mt-1">✓ Best Price</p>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Fuel Type */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      <div className="flex items-center gap-2">
                        <Fuel size={18} className="text-primary" />
                        Fuel Type
                      </div>
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        {car.fuelType}
                      </td>
                    ))}
                  </tr>

                  {/* Mileage */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      <div className="flex items-center gap-2">
                        <Gauge size={18} className="text-primary" />
                        Mileage
                      </div>
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        <p className="font-semibold">{car.mileage}</p>
                        {summary.bestMileage.carId === car._id && (
                          <p className="text-success text-xs mt-1">✓ Best Mileage</p>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Transmission */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      Transmission
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        {car.transmission}
                      </td>
                    ))}
                  </tr>

                  {/* Seating */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      <div className="flex items-center gap-2">
                        <Users size={18} className="text-primary" />
                        Seating
                      </div>
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        {car.seatingCapacity} Seats
                      </td>
                    ))}
                  </tr>

                  {/* Engine */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      <div className="flex items-center gap-2">
                        <Zap size={18} className="text-primary" />
                        Engine
                      </div>
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center text-sm">
                        {car.engine}
                      </td>
                    ))}
                  </tr>

                  {/* Body Type */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      Body Type
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        {car.bodyType}
                      </td>
                    ))}
                  </tr>

                  {/* Features Count */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      Features
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        <span className="badge badge-primary">
                          {car.features?.length || 0} Features
                        </span>
                        {summary.bestFeatures.carId === car._id && (
                          <p className="text-success text-xs mt-1">✓ Most Features</p>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Rating */}
                  <tr className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-700">
                      Rating
                    </td>
                    {cars.map((car) => (
                      <td key={car._id} className="px-6 py-4 text-center">
                        <span className="text-lg font-bold text-warning">
                          {car.rating > 0 ? car.rating : 'N/A'}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Similarities & Differences */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Similarities */}
            {summary.similarities.length > 0 && (
              <div className="card p-6">
                <h2 className="text-2xl font-bold text-success mb-4">
                  Similarities
                </h2>
                <ul className="space-y-2">
                  {summary.similarities.map((sim, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-success text-xl font-bold">✓</span>
                      <span className="text-gray-700">{sim}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Differences */}
            {summary.differences.length > 0 && (
              <div className="card p-6">
                <h2 className="text-2xl font-bold text-warning mb-4">
                  Key Differences
                </h2>
                <ul className="space-y-3">
                  {summary.differences.map((diff, idx) => (
                    <div key={idx} className="border-l-4 border-warning pl-3">
                      <p className="font-semibold text-gray-700">
                        {diff.category}
                      </p>
                      <p className="text-sm text-gray-600">{diff.details}</p>
                    </div>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-center mb-8">
            <button
              onClick={clearSelection}
              className="btn-outline"
            >
              Clear Comparison
            </button>
            <button
              onClick={() => navigate('/cars')}
              className="btn-secondary"
            >
              Add More Cars
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-secondary mb-8">
          Compare Cars
        </h1>

        {/* Selected Cars Preview */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-secondary mb-4">
            Selected Cars ({selectedCars.length})
          </h2>
          <div className="grid-responsive">
            {selectedCars.map((car) => (
              <div key={car._id} className="card p-6 relative">
                <button
                  onClick={() => removeCar(car._id)}
                  className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>

                <h3 className="text-xl font-bold text-secondary mb-4">
                  {car.name}
                </h3>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <p><span className="font-semibold">Brand:</span> {car.brand}</p>
                  <p>
                    <span className="font-semibold">Price:</span> ₹
                    {(car.price / 100000).toFixed(2)}L
                  </p>
                  <p>
                    <span className="font-semibold">Fuel:</span> {car.fuelType}
                  </p>
                  <p>
                    <span className="font-semibold">Mileage:</span> {car.mileage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Compare Button */}
        {selectedCars.length >= 2 && (
          <div className="text-center mb-8">
            <button
              onClick={handleCompare}
              disabled={loading}
              className="btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Comparison...' : 'Generate Comparison Report'}
            </button>
          </div>
        )}

        {/* Add More Cars Button */}
        {selectedCars.length < 2 && (
          <div className="card p-12 text-center">
            <p className="text-xl text-gray-600 mb-4">
              Please select at least 2 cars to compare
            </p>
            <button
              onClick={() => navigate('/cars')}
              className="btn-primary"
            >
              Browse Cars
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Compare;
