import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Trash2, Plus } from 'lucide-react';
import apiClient from '../utils/apiClient';
import toast from 'react-hot-toast';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';

const AdminCarManagement = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ open: false, carId: null, carName: null });
  const [deleting, setDeleting] = useState(false);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    fetchCars();
  }, [page]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/cars', {
        params: { page, limit }
      });
      setCars(response.data.data);
      setTotalPages(response.data.totalPages);
      setTotalCount(response.data.totalCount);
    } catch (error) {
      console.error('Error fetching cars:', error);
      toast.error('Failed to load cars');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (carId, carName) => {
    setDeleteModal({ open: true, carId, carName });
  };

  const handleConfirmDelete = async () => {
    try {
      setDeleting(true);
      await apiClient.delete(`/cars/${deleteModal.carId}`);
      toast.success('Car deleted successfully');
      setDeleteModal({ open: false, carId: null, carName: null });
      fetchCars();
    } catch (error) {
      console.error('Error deleting car:', error);
      toast.error(error.response?.data?.message || 'Failed to delete car');
    } finally {
      setDeleting(false);
    }
  };

  const handleCloseModal = () => {
    setDeleteModal({ open: false, carId: null, carName: null });
  };

  if (loading && cars.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-600">Loading cars...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-secondary">Manage Cars</h1>
          <Link to="/admin/add-car" className="btn-primary flex items-center gap-2">
            <Plus size={20} />
            Add New Car
          </Link>
        </div>

        {cars.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600 mb-4">No cars found</p>
            <Link to="/admin/add-car" className="btn-primary">
              Add First Car
            </Link>
          </div>
        ) : (
          <>
            <div className="card p-6 overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Car Name
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Brand
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Fuel Type
                    </th>
                    <th className="px-6 py-3 text-left font-semibold text-gray-700">
                      Transmission
                    </th>
                    <th className="px-6 py-3 text-center font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map((car) => (
                    <tr key={car._id} className="border-t hover:bg-gray-50">
                      <td className="px-6 py-4 font-semibold text-secondary">
                        {car.name}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {car.brand}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        ₹{(car.price / 100000).toFixed(2)}L
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {car.fuelType}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {car.transmission}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-3">
                          <Link
                            to={`/admin/cars/${car._id}/edit`}
                            className="inline-flex items-center gap-1 px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition"
                            title="Edit car"
                          >
                            <Edit2 size={18} />
                            <span className="text-sm">Edit</span>
                          </Link>
                          <button
                            onClick={() => handleDeleteClick(car._id, car.name)}
                            className="inline-flex items-center gap-1 px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                            title="Delete car"
                          >
                            <Trash2 size={18} />
                            <span className="text-sm">Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-between items-center mt-8">
                <p className="text-gray-600">
                  Showing {cars.length} of {totalCount} cars
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={`px-3 py-2 rounded ${
                          p === page
                            ? 'bg-primary text-white'
                            : 'bg-white border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => setPage(Math.min(totalPages, page + 1))}
                    disabled={page === totalPages}
                    className="px-4 py-2 bg-white border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <DeleteConfirmationModal
          isOpen={deleteModal.open}
          itemName={deleteModal.carName}
          itemType="car"
          onConfirm={handleConfirmDelete}
          onCancel={handleCloseModal}
          isDeleting={deleting}
        />
      )}
    </div>
  );
};

export default AdminCarManagement;
