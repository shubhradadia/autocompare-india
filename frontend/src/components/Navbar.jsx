import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, User, BarChart3, Home, Car, Zap, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout, loading, error } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/login');
      setIsOpen(false);
    } catch (err) {
      console.error('Logout failed:', err);
      toast.error('Logout failed, but clearing session');
      navigate('/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-orange-600 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <Zap size={24} className="text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="text-lg font-black text-secondary">AutoCompare</div>
                <div className="text-xs text-primary font-bold">India's #1 Car Comparison</div>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary transition-colors font-semibold flex items-center gap-1"
            >
              <Home size={18} /> Home
            </Link>
            <Link
              to="/cars"
              className="text-gray-700 hover:text-primary transition-colors font-semibold flex items-center gap-1"
            >
              <Car size={18} /> Browse Cars
            </Link>
            {isAuthenticated && (
              <>
                <Link
                  to="/compare"
                  className="text-gray-700 hover:text-primary transition-colors font-semibold flex items-center gap-1"
                >
                  <BarChart3 size={18} /> Compare
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin/dashboard"
                    className="text-gray-700 hover:text-primary transition-colors font-semibold flex items-center gap-1 bg-primary bg-opacity-10 px-3 py-1 rounded-full"
                  >
                    <BarChart3 size={18} /> Admin
                  </Link>
                )}
              </>
            )}
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-3 bg-gray-100 px-4 py-2 rounded-full">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-semibold text-gray-700">
                    {user?.name?.split(' ')[0]}
                  </span>
                </div>
                {isAdmin && (
                  <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                    ADMIN
                  </span>
                )}
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex items-center gap-2 px-4 py-2 bg-danger text-white rounded-lg hover:bg-red-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                  title={user?.email}
                >
                  <LogOut size={18} />
                  {isLoggingOut ? 'Logging out...' : 'Logout'}
                </button>
              </div>
            ) : (
              <div className="hidden md:flex gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-primary border-2 border-primary rounded-lg hover:bg-primary hover:text-white transition-all font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {isOpen ? (
                <X size={24} className="text-secondary" />
              ) : (
                <Menu size={24} className="text-secondary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 animate-in">
            <div className="space-y-3">
              <Link
                to="/"
                className="block px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg font-semibold"
                onClick={() => setIsOpen(false)}
              >
                🏠 Home
              </Link>
              <Link
                to="/cars"
                className="block px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg font-semibold"
                onClick={() => setIsOpen(false)}
              >
                🚗 Browse Cars
              </Link>
              {isAuthenticated ? (
                <>
                  <Link
                    to="/compare"
                    className="block px-4 py-2 text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg font-semibold"
                    onClick={() => setIsOpen(false)}
                  >
                    📊 Compare
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin/dashboard"
                      className="block px-4 py-2 text-white bg-primary rounded-lg font-semibold"
                      onClick={() => setIsOpen(false)}
                    >
                      👨‍💼 Admin Dashboard
                    </Link>
                  )}
                  <div className="border-t pt-3 mt-3">
                    <p className="px-4 py-2 text-sm font-semibold text-gray-700">
                      👤 {user?.name}
                    </p>
                    <p className="px-4 py-1 text-xs text-gray-600">
                      {user?.email}
                    </p>
                    {isAdmin && (
                      <p className="px-4 py-1 text-xs bg-primary text-white rounded font-bold inline-block ml-4 mt-1">
                        ADMIN
                      </p>
                    )}
                    <button
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="w-full text-left px-4 py-2 text-danger hover:bg-red-50 rounded-lg font-semibold mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      🚪 {isLoggingOut ? 'Logging out...' : 'Logout'}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="block px-4 py-2 text-primary border-2 border-primary rounded-lg font-semibold text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="block px-4 py-2 bg-primary text-white rounded-lg font-semibold text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
