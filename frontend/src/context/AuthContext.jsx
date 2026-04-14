import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/authService';
import apiClient from '../utils/apiClient';

const AuthContext = createContext();

const TokenRefreshManager = () => {
  // Manages automatic token refresh
  const refreshToken = useCallback(async (currentToken) => {
    try {
      const response = await authService.refreshToken(currentToken);
      if (response.success) {
        return response.token;
      }
    } catch (error) {
      console.error('Token refresh failed:', error);
    }
    return null;
  }, []);

  return { refreshToken };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTokenRefreshing, setIsTokenRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const { refreshToken: refreshAccessToken } = TokenRefreshManager();

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
          try {
            const parsedUser = JSON.parse(storedUser);
            
            // Restore session from localStorage without backend verification
            // Backend will verify token on first API call
            // Token refresh interceptor will handle 401 errors
            setToken(storedToken);
            setUser(parsedUser);
            
            console.log('[AUTH] Session restored from localStorage for user:', parsedUser.email);
          } catch (parseError) {
            console.error('[AUTH] Error parsing stored user:', parseError);
            authService.clearAuthData();
            setError('Failed to restore session');
          }
        } else {
          console.log('[AUTH] No stored session found');
        }
      } catch (error) {
        console.error('[AUTH] Initialization error:', error);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // Setup token refresh interceptor
  useEffect(() => {
    const responseInterceptor = apiClient.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        // If token expired and we haven't already tried to refresh
        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          token &&
          !isTokenRefreshing
        ) {
          originalRequest._retry = true;
          setIsTokenRefreshing(true);

          try {
            const newToken = await refreshAccessToken(token);
            if (newToken) {
              setToken(newToken);
              authService.setAuthData(newToken, user);
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return apiClient(originalRequest);
            } else {
              // Refresh failed, logout
              handleLogout();
            }
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            handleLogout();
          } finally {
            setIsTokenRefreshing(false);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      apiClient.interceptors.response.eject(responseInterceptor);
    };
  }, [token, isTokenRefreshing, user, refreshAccessToken]);

  const login = useCallback(async (userData, authToken) => {
    try {
      setLoading(true);
      setError(null);
      
      setUser(userData);
      setToken(authToken);
      authService.setAuthData(authToken, userData);
      
      return { success: true };
    } catch (err) {
      const errorMsg = 'Login failed';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await authService.register(userData);
      if (response.success) {
        const { token: authToken, user: newUser } = response;
        setUser(newUser);
        setToken(authToken);
        authService.setAuthData(authToken, newUser);
        return { success: true };
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      setLoading(true);
      await authService.logout();
    } catch (error) {
      console.error('Logout request failed:', error);
    } finally {
      handleLogout();
    }
  }, []);

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    authService.clearAuthData();
    setError(null);
    setLoading(false);
  };

  const fetchProfile = useCallback(async () => {
    try {
      const response = await authService.getProfile();
      if (response.success) {
        setUser(response.user);
        authService.setAuthData(token, response.user);
        return response.user;
      }
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      return null;
    }
  }, [token]);

  const verifySession = useCallback(async () => {
    if (!token) return false;
    
    try {
      const response = await authService.verifyToken(token);
      return response.success && response.isValid;
    } catch (error) {
      return false;
    }
  }, [token]);

  const value = {
    user,
    token,
    loading,
    error,
    isTokenRefreshing,
    login,
    register,
    logout,
    fetchProfile,
    verifySession,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'Admin',
    clearError: () => setError(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
