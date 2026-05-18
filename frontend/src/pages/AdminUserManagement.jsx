import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import apiClient from '../utils/apiClient';
import toast from 'react-hot-toast';

const AdminUserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/admin/users');
      setUsers(response.data.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-gray-600">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Users className="text-secondary" size={24} />
          </div>
          <h1 className="text-4xl font-bold text-secondary">User Management</h1>
        </div>

        {users.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-gray-600">No users found</p>
          </div>
        ) : (
          <div className="card p-6 overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left font-semibold text-gray-700">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-center font-semibold text-gray-700">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id} className="border-t hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-secondary">
                      {user.name}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {user.email}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          user.role === 'Admin'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 text-gray-600 text-sm">
          <p>
            Total Users: <span className="font-bold text-secondary">{users.length}</span>
          </p>
          <p>
            Admins: <span className="font-bold text-secondary">{users.filter(u => u.role === 'Admin').length}</span>
          </p>
          <p>
            Regular Users: <span className="font-bold text-secondary">{users.filter(u => u.role === 'User').length}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminUserManagement;
