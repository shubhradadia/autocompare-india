import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

console.log('[API] Base URL:', API_BASE_URL);

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 second timeout
});

// Request interceptor - Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`[API REQUEST] ${config.method.toUpperCase()} ${config.url}`);
    
    return config;
  },
  (error) => {
    console.error('[API REQUEST ERROR]', error.message);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle responses and errors
apiClient.interceptors.response.use(
  (response) => {
    console.log(`[API RESPONSE] ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url;
    const errorMessage = error.response?.data?.message || error.message;

    console.error(`[API ERROR] ${status} ${url}`, errorMessage);

    // Handle 401 Unauthorized
    if (status === 401) {
      // Check if it's a token issue
      if (error.response?.data?.message === 'Token expired') {
        console.warn('[API] Token expired - session management will handle refresh');
      } else {
        console.warn('[API] Unauthorized - clearing credentials');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        // Optionally redirect to login, but let the context handle it
      }
    }

    // Handle 403 Forbidden
    if (status === 403) {
      console.warn('[API] Access denied - insufficient permissions');
    }

    // Handle 404 Not Found
    if (status === 404) {
      console.warn('[API] Resource not found');
    }

    // Handle 500 Server Error
    if (status >= 500) {
      console.error('[API] Server error - backend may be down');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
