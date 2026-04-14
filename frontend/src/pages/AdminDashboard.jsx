import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Car, BarChart3, TrendingUp } from 'lucide-react';
import apiClient from '../utils/apiClient';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/admin/dashboard/stats');
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-secondary">Admin Dashboard</h1>
          <Link to="/admin/add-car" className="btn-primary">
            + Add New Car
          </Link>
        </div>

        {/* Stats Grid */}
        {stats && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Total Users */}
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">
                    Total Users
                  </p>
                  <p className="text-4xl font-bold text-secondary mt-2">
                    {stats.stats.totalUsers}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="text-secondary" size={24} />
                </div>
              </div>
            </div>

            {/* Total Cars */}
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">
                    Total Cars
                  </p>
                  <p className="text-4xl font-bold text-primary mt-2">
                    {stats.stats.totalCars}
                  </p>
                </div>
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <Car className="text-primary" size={24} />
                </div>
              </div>
            </div>

            {/* Total Comparisons */}
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">
                    Comparisons
                  </p>
                  <p className="text-4xl font-bold text-success mt-2">
                    {stats.stats.totalComparisons}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="text-success" size={24} />
                </div>
              </div>
            </div>

            {/* Avg Price */}
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-semibold">
                    Avg Price
                  </p>
                  <p className="text-4xl font-bold text-warning mt-2">
                    ₹{stats.priceStats.avgPrice ? (stats.priceStats.avgPrice / 100000).toFixed(2) : 0}L
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-warning" size={24} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Popular Brands */}
          {stats && (
            <div className="card p-6 lg:col-span-2">
              <h2 className="text-2xl font-bold text-secondary mb-6">
                Popular Brands
              </h2>
              <div className="space-y-4">
                {stats.popularBrands.map((brand, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <p className="font-semibold text-gray-700">{brand.brand}</p>
                    <div className="flex items-center gap-2">
                      <div className="w-48 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{
                            width: `${(brand.carCount / Math.max(...stats.popularBrands.map((b) => b.carCount))) * 100}%`,
                          }}
                        ></div>
                      </div>
                      <span className="font-bold text-secondary w-12 text-right">
                        {brand.carCount}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Fuel Distribution */}
          {stats && (
            <div className="card p-6">
              <h2 className="text-2xl font-bold text-secondary mb-6">
                Fuel Type Distribution
              </h2>
              <div className="space-y-4">
                {stats.fuelDistribution.map((fuel, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between mb-2">
                      <p className="font-semibold text-gray-700">{fuel.type}</p>
                      <p className="text-secondary font-bold">{fuel.count}</p>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-secondary h-2 rounded-full"
                        style={{
                          width: `${(fuel.count / Math.max(...stats.fuelDistribution.map((f) => f.count))) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Most Compared Cars */}
        {stats && stats.mostCompared.length > 0 && (
          <div className="card p-6 mt-8">
            <h2 className="text-2xl font-bold text-secondary mb-6">
              Most Compared Cars
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Car
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Brand
                    </th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">
                      Comparisons
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.mostCompared.map((car, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold text-secondary">
                        {car.carName}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {car.brand}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="badge badge-primary">
                          {car.comparisonCount}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Admin Actions */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="card p-6">
            <h3 className="text-xl font-bold text-secondary mb-4">
              Manage Cars
            </h3>
            <p className="text-gray-600 mb-4">
              Add, edit, or delete cars from the database
            </p>
            <Link to="/admin/cars" className="btn-secondary">
              Manage Cars
            </Link>
          </div>
          <div className="card p-6">
            <h3 className="text-xl font-bold text-secondary mb-4">
              View Users
            </h3>
            <p className="text-gray-600 mb-4">
              View all registered users on the platform
            </p>
            <Link to="/admin/users" className="btn-secondary">
              View Users
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
