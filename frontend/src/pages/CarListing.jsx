import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import apiClient from '../utils/apiClient';
import CarCard from '../components/CarCard';
import CarFilter from '../components/CarFilter';

const CarListing = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setPage(1);
    fetchCars(1);
  }, [filters, search]);

  const fetchCars = async (pageNum = 1) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (filters.brand) params.append('brand', filters.brand);
      if (filters.fuelType) params.append('fuelType', filters.fuelType);
      if (filters.bodyType) params.append('bodyType', filters.bodyType);
      if (filters.priceMin) params.append('priceMin', filters.priceMin);
      if (filters.priceMax) params.append('priceMax', filters.priceMax);
      if (search) params.append('search', search);
      params.append('page', pageNum);
      params.append('limit', 12);

      const response = await apiClient.get(`/cars?${params.toString()}`);
      setCars(response.data.data);
      setTotalPages(response.data.totalPages);
      setTotalCount(response.data.totalCount);
      setPage(pageNum);
    } catch (error) {
      console.error('Error fetching cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSearch = (searchTerm) => {
    setSearch(searchTerm);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-secondary mb-8">Browse Cars</h1>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div className="lg:col-span-1">
            <CarFilter onFilter={handleFilterChange} onSearch={handleSearch} />
          </div>

          {/* Cars Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="text-center py-16">
                <p className="text-lg text-gray-600">Loading cars...</p>
              </div>
            ) : cars.length > 0 ? (
              <>
                <p className="text-gray-600 mb-6">
                  Found <span className="font-bold text-secondary">{totalCount}</span> cars (Showing {cars.length} on page {page} of {totalPages})
                </p>
                <div className="grid-responsive">
                  {cars.map((car) => (
                    <CarCard
                      key={car._id}
                      car={car}
                      onSelect={(carId) => navigate(`/cars/${carId}`)}
                    />
                  ))}
                </div>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <div className="mt-8 flex justify-center gap-2 flex-wrap">
                    {page > 1 && (
                      <button
                        onClick={() => fetchCars(page - 1)}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                      >
                        ← Previous
                      </button>
                    )}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => fetchCars(pageNum)}
                        className={`px-4 py-2 rounded-lg transition ${
                          pageNum === page
                            ? 'bg-primary text-white'
                            : 'bg-white border border-gray-300 hover:border-primary text-gray-700'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                    {page < totalPages && (
                      <button
                        onClick={() => fetchCars(page + 1)}
                        className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition"
                      >
                        Next →
                      </button>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="card p-12 text-center">
                <p className="text-xl text-gray-600">
                  No cars found matching your filters
                </p>
                <p className="text-gray-500 mt-2">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarListing;
