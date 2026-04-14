import React, { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import apiClient from '../utils/apiClient';

const CarFilter = ({ onFilter, onSearch }) => {
  const [filters, setFilters] = useState({
    brand: '',
    fuelType: '',
    bodyType: '',
    priceMin: '',
    priceMax: '',
  });

  const [brands, setBrands] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchBrands();
  }, []);

  const fetchBrands = async () => {
    try {
      const response = await apiClient.get('/cars/brands');
      setBrands(response.data.data);
    } catch (error) {
      console.error('Error fetching brands:', error);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const updatedFilters = { ...filters, [name]: value };
    setFilters(updatedFilters);
    onFilter(updatedFilters);
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  const resetFilters = () => {
    setFilters({
      brand: '',
      fuelType: '',
      bodyType: '',
      priceMin: '',
      priceMax: '',
    });
    setSearchTerm('');
    onFilter({});
    onSearch('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
      <h3 className="text-xl font-bold text-secondary mb-4">Filters</h3>

      {/* Search */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Search Cars
        </label>
        <div className="relative">
          {/* <Search className="absolute left-3 top-3 text-gray-400" size={20} /> */}
          <input
            type="text"
            placeholder="Search by name or brand..."
            value={searchTerm}
            onChange={handleSearch}
            className="input-field pl-10"
          />
        </div>
      </div>

      {/* Brand */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Brand
        </label>
        <select
          name="brand"
          value={filters.brand}
          onChange={handleFilterChange}
          className="input-field"
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      {/* Fuel Type */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Fuel Type
        </label>
        <select
          name="fuelType"
          value={filters.fuelType}
          onChange={handleFilterChange}
          className="input-field"
        >
          <option value="">All Types</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Electric">Electric</option>
          <option value="Hybrid">Hybrid</option>
          <option value="CNG">CNG</option>
        </select>
      </div>

      {/* Body Type */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Body Type
        </label>
        <select
          name="bodyType"
          value={filters.bodyType}
          onChange={handleFilterChange}
          className="input-field"
        >
          <option value="">All Types</option>
          <option value="SUV">SUV</option>
          <option value="Sedan">Sedan</option>
          <option value="Hatchback">Hatchback</option>
          <option value="MUV">MUV</option>
          <option value="Coupe">Coupe</option>
        </select>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Price Range (₹)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            name="priceMin"
            placeholder="Min"
            value={filters.priceMin}
            onChange={handleFilterChange}
            className="input-field text-sm"
          />
          <input
            type="number"
            name="priceMax"
            placeholder="Max"
            value={filters.priceMax}
            onChange={handleFilterChange}
            className="input-field text-sm"
          />
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={resetFilters}
        className="w-full px-4 py-2 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
      >
        Reset Filters
      </button>
    </div>
  );
};

export default CarFilter;
