// src/shared/services/axios.js

import axios from 'axios';
import { store } from '@/app/store';
import { logoutUser } from '@/features/auth/store/authSlice';
import { env } from '@/app/config/env';

// API URL configuration with fallbacks
const API_URL = 
  env?.apiUrl ||
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  'http://localhost:5000/api';

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000, // Increased timeout for code execution
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // For cookies
});

// REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from multiple possible storage locations
    const token = 
      localStorage.getItem('accessToken') ||
      localStorage.getItem('token') ||
      sessionStorage.getItem('accessToken');

    // Add token to headers if exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracking (useful for debugging)
    config.headers['X-Request-ID'] = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

    // Log request in development
    if (import.meta.env.DEV) {
      console.log(`[API] ${config.method.toUpperCase()} ${config.url}`, config.data || '');
    }

    return config;
  },
  (error) => {
    console.error('[API] Request Error:', error);
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
  (response) => {
    // Log response in development
    if (import.meta.env.DEV) {
      console.log(`[API] Response ${response.status} from ${response.config.url}`, response.data);
    }
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    // Handle network errors
    if (!error.response) {
      console.error('[API] Network Error:', error.message);
      return Promise.reject({
        message: 'Network error - please check your connection',
        original: error,
      });
    }

    // Handle 401 Unauthorized - Token refresh flow
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Attempt to refresh the token
        const refreshToken = 
          localStorage.getItem('refreshToken') ||
          localStorage.getItem('token');

        if (!refreshToken) {
          throw new Error('No refresh token available');
        }

        // Try to refresh the token
        const { data } = await axios.post(
          `${API_URL}/auth/refresh-token`,
          { refreshToken },
          {
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json',
            },
          }
        );

        // Store new tokens
        if (data.accessToken) {
          localStorage.setItem('accessToken', data.accessToken);
          localStorage.setItem('token', data.accessToken);
        }

        if (data.refreshToken) {
          localStorage.setItem('refreshToken', data.refreshToken);
        }

        // Retry original request with new token
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return axiosInstance(originalRequest);

      } catch (refreshError) {
        // Refresh failed - logout user
        console.error('[API] Token refresh failed:', refreshError);
        
        // Clear all auth data
        localStorage.removeItem('accessToken');
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        sessionStorage.removeItem('accessToken');
        sessionStorage.removeItem('user');

        // Dispatch logout if Redux is available
        try {
          if (store && store.dispatch) {
            store.dispatch(logoutUser());
          }
        } catch (e) {
          console.warn('[API] Could not dispatch logout action:', e);
        }

        // Redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login?session=expired';
        }

        return Promise.reject({
          message: 'Session expired - please login again',
          original: refreshError,
        });
      }
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      console.warn('[API] Forbidden access:', error.response.data);
      return Promise.reject({
        message: 'You do not have permission to perform this action',
        status: 403,
        data: error.response.data,
      });
    }

    // Handle 404 Not Found
    if (error.response?.status === 404) {
      console.warn('[API] Resource not found:', error.response.config.url);
      return Promise.reject({
        message: 'Resource not found',
        status: 404,
        data: error.response.data,
      });
    }

    // Handle 429 Rate Limiting
    if (error.response?.status === 429) {
      console.warn('[API] Rate limit exceeded');
      return Promise.reject({
        message: 'Too many requests - please slow down',
        status: 429,
        retryAfter: error.response.headers['retry-after'],
      });
    }

    // Handle 500+ Server Errors
    if (error.response?.status >= 500) {
      console.error('[API] Server Error:', error.response.status, error.response.data);
      return Promise.reject({
        message: 'Server error - please try again later',
        status: error.response.status,
        data: error.response.data,
      });
    }

    // Default error handling
    return Promise.reject({
      message: error.response?.data?.message || error.message || 'An error occurred',
      status: error.response?.status,
      data: error.response?.data,
      original: error,
    });
  }
);

// HELPER METHODS
// Method to check authentication status
export const isAuthenticated = () => {
  const token = localStorage.getItem('accessToken') || localStorage.getItem('token');
  return !!token;
};

// Method to get current user info
export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  } catch {
    return null;
  }
};

// Method to update auth headers manually
export const updateAuthToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem('accessToken', token);
    localStorage.setItem('token', token);
  } else {
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

// Method to clear auth data
export const clearAuthData = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  sessionStorage.removeItem('accessToken');
  sessionStorage.removeItem('user');
  delete axiosInstance.defaults.headers.common.Authorization;
};

// EXPORT
export default axiosInstance;