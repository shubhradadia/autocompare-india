import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { X, Upload, Image as ImageIcon } from 'lucide-react';
import apiClient from '../utils/apiClient';
import toast from 'react-hot-toast';

const CarForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    price: '',
    fuelType: '',
    transmission: '',
    mileage: '',
    engine: '',
    seatingCapacity: '',
    bodyType: '',
    features: '',
    pros: '',
    cons: '',
    rating: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchCar();
    }
  }, [id]);

  const fetchCar = async () => {
    try {
      const response = await apiClient.get(`/cars/${id}`);
      const car = response.data.data;
      setFormData({
        ...car,
        features: car.features?.join(', ') || '',
        pros: car.pros?.join(', ') || '',
        cons: car.cons?.join(', ') || '',
      });
      setUploadedImages(car.images || []);
    } catch (error) {
      console.error('Error fetching car:', error);
      toast.error('Failed to load car details');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files || []);

    // Validate files
    const validFiles = [];
    const previews = [];

    files.forEach((file) => {
      // Check file type
      if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
        toast.error(`${file.name} - Only JPG and PNG files are allowed`);
        return;
      }

      // Check file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} - File size must be less than 5MB`);
        return;
      }

      validFiles.push(file);

      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        previews.push({
          id: Math.random(),
          url: reader.result,
          name: file.name,
        });
        if (previews.length === validFiles.length) {
          setImagePreviews((prev) => [...prev, ...previews]);
        }
      };
      reader.readAsDataURL(file);
    });

    setSelectedFiles((prev) => [...prev, ...validFiles]);
    e.target.value = ''; // Reset input
  };

  const handleRemovePreview = (id) => {
    setImagePreviews((prev) => prev.filter((img) => img.id !== id));
    setSelectedFiles((prev) => {
      const newFiles = [...prev];
      newFiles.splice(id, 1);
      return newFiles;
    });
  };

  const handleRemoveUploadedImage = (index) => {
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadImagesToServer = async () => {
    if (selectedFiles.length === 0) {
      return uploadedImages; // Return existing images if no new files
    }

    try {
      setUploadingImages(true);
      const formDataToSend = new FormData();

      selectedFiles.forEach((file) => {
        formDataToSend.append('files', file);
      });

      const response = await apiClient.post('/cars/upload-images', formDataToSend, {
        headers: {
          'Content-Type': undefined,
        },
      });

      const newImages = response.data.data || [];
      setUploadedImages((prev) => [...prev, ...newImages]);
      setSelectedFiles([]);
      setImagePreviews([]);
      toast.success('Images uploaded successfully');

      return [...uploadedImages, ...newImages];
    } catch (error) {
      console.error('Error uploading images:', error);
      toast.error(error.response?.data?.message || 'Failed to upload images');
      throw error;
    } finally {
      setUploadingImages(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Upload images first if any new files
      let finalImages = uploadedImages;
      if (selectedFiles.length > 0) {
        finalImages = await uploadImagesToServer();
      }

      const submitData = {
        ...formData,
        price: parseInt(formData.price),
        seatingCapacity: parseInt(formData.seatingCapacity),
        rating: parseFloat(formData.rating) || 0,
        features: formData.features
          .split(',')
          .map((f) => f.trim())
          .filter((f) => f),
        pros: formData.pros
          .split(',')
          .map((p) => p.trim())
          .filter((p) => p),
        cons: formData.cons
          .split(',')
          .map((c) => c.trim())
          .filter((c) => c),
        images: finalImages,
      };

      if (isEditMode) {
        await apiClient.put(`/cars/${id}`, submitData);
        toast.success('Car updated successfully');
      } else {
        await apiClient.post('/cars', submitData);
        toast.success('Car added successfully');
      }

      navigate('/admin/cars');
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error(error.response?.data?.message || 'Failed to save car');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-secondary mb-8">
          {isEditMode ? 'Edit Car' : 'Add New Car'}
        </h1>

        <div className="card p-8">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Car Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Brand *
                </label>
                <select
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select Brand</option>
                  <option value="Maruti">Maruti</option>
                  <option value="Hyundai">Hyundai</option>
                  <option value="Tata">Tata</option>
                  <option value="Mahindra">Mahindra</option>
                  <option value="Honda">Honda</option>
                  <option value="Toyota">Toyota</option>
                  <option value="Skoda">Skoda</option>
                  <option value="Volkswagen">Volkswagen</option>
                  <option value="Kia">Kia</option>
                  <option value="MG">MG</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fuel Type *
                </label>
                <select
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select Fuel Type</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Transmission *
                </label>
                <select
                  name="transmission"
                  value={formData.transmission}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select Transmission</option>
                  <option value="Manual">Manual</option>
                  <option value="Automatic">Automatic</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mileage *
                </label>
                <input
                  type="text"
                  name="mileage"
                  value={formData.mileage}
                  onChange={handleChange}
                  placeholder="e.g., 18 km/l"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Engine *
                </label>
                <input
                  type="text"
                  name="engine"
                  value={formData.engine}
                  onChange={handleChange}
                  placeholder="e.g., 1.2L Petrol"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Seating Capacity *
                </label>
                <input
                  type="number"
                  name="seatingCapacity"
                  value={formData.seatingCapacity}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Body Type *
                </label>
                <select
                  name="bodyType"
                  value={formData.bodyType}
                  onChange={handleChange}
                  className="input-field"
                  required
                >
                  <option value="">Select Body Type</option>
                  <option value="SUV">SUV</option>
                  <option value="Sedan">Sedan</option>
                  <option value="Hatchback">Hatchback</option>
                  <option value="MUV">MUV</option>
                  <option value="Coupe">Coupe</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Rating (0-5)
                </label>
                <input
                  type="number"
                  name="rating"
                  step="0.1"
                  min="0"
                  max="5"
                  value={formData.rating}
                  onChange={handleChange}
                  className="input-field"
                />
              </div>
            </div>

            {/* Features, Pros, Cons */}
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Features (comma separated)
                </label>
                <textarea
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  rows="4"
                  placeholder="e.g., Sunroof, Touchscreen, Backup Camera"
                  className="input-field"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Pros (comma separated)
                </label>
                <textarea
                  name="pros"
                  value={formData.pros}
                  onChange={handleChange}
                  rows="4"
                  placeholder="e.g., Affordable, Good Mileage"
                  className="input-field"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Cons (comma separated)
                </label>
                <textarea
                  name="cons"
                  value={formData.cons}
                  onChange={handleChange}
                  rows="4"
                  placeholder="e.g., Small Boot Space, No Sunroof"
                  className="input-field"
                ></textarea>
              </div>
            </div>

            {/* Description */}
            <div className="mt-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                placeholder="Detailed description about the car..."
                className="input-field"
              ></textarea>
            </div>

            {/* Car Images */}
            <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="text-blue-600" size={24} />
                <h3 className="text-xl font-bold text-secondary">Car Images</h3>
              </div>

              {/* File Input */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Upload Images (JPG, PNG - Max 5MB each, up to 5 images)
                </label>
                <div className="relative border-2 border-dashed border-blue-300 rounded-lg p-6 hover:bg-blue-100 transition cursor-pointer">
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png"
                    onChange={handleImageSelect}
                    disabled={uploadingImages}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                  />
                  <div className="text-center">
                    <Upload className="mx-auto text-blue-600 mb-2" size={32} />
                    <p className="text-gray-700 font-semibold">
                      Click to select or drag and drop images
                    </p>
                    <p className="text-sm text-gray-600">JPG, PNG files up to 5MB</p>
                  </div>
                </div>
              </div>

              {/* Uploaded Images */}
              {uploadedImages.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-700 mb-3">Uploaded Images</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative group">
                        <img
                          src={`http://localhost:5000${image}`}
                          alt="Uploaded car"
                          className="w-full h-24 object-cover rounded-lg"
                          onError={(e) => {
                            e.target.src = '/images/cars/car-placeholder.svg';
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveUploadedImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                          title="Remove image"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Preview Images */}
              {imagePreviews.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">
                    Preview ({imagePreviews.length} new)
                    {uploadingImages && <span className="text-xs text-blue-600 ml-2">Uploading...</span>}
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imagePreviews.map((preview) => (
                      <div key={preview.id} className="relative group">
                        <img
                          src={preview.url}
                          alt="Preview"
                          className="w-full h-24 object-cover rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemovePreview(preview.id)}
                          disabled={uploadingImages}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition disabled:opacity-50"
                          title="Remove preview"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {uploadedImages.length === 0 && imagePreviews.length === 0 && (
                <p className="text-gray-600 text-sm italic">No images selected yet</p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              <button
                type="submit"
                disabled={loading || uploadingImages}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Saving...' : uploadingImages ? 'Uploading Images...' : isEditMode ? 'Update Car' : 'Add Car'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/cars')}
                disabled={loading || uploadingImages}
                className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CarForm;
