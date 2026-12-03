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
    Accept: 'application/json',
  },
  withCredentials: true, // For cookies
});

// REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from available storage locations
    const token =
      localStorage.getItem('accessToken') ||
      localStorage.getItem('token') ||
      sessionStorage.getItem('accessToken');

    // Add token to headers if present
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request ID for tracking (useful for debugging)
    config.headers = config.headers || {};
    config.headers['X-Request-ID'] = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

    // Log request in development
    if (import.meta.env.DEV) {
      console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`, config.data || '');
    }

    return config;
  },
  (error) => {
    console.error('[API] Request Error:', error);
    return Promise.reject(error);
  }
);

// RESPONSE INTERCEPTOR
let refreshPromise = null;

axiosInstance.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(`[API] Response ${response.status} from ${response.config.url}`, response.data);
    }
    return response;
  },

  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    // Handle network / no-response errors
    if (!error.response) {
      console.error('[API] Network Error:', error.message);
      return Promise.reject({
        message: 'Network error - please check your connection',
        status: null,
        data: null,
        original: error,
      });
    }

    if (!originalRequest) {
      return Promise.reject({
        message: error.response?.data?.message || error.message || 'Request failed',
        status,
        data: error.response?.data,
        original: error,
      });
    }

    // Never attempt token refresh for authentication endpoints
    const authEndpoints = [
      '/auth/login',
      '/auth/register',
      '/auth/refresh-token',
      '/auth/forgot-password',
      '/auth/reset-password',
    ];

    const isAuthEndpoint = authEndpoints.some((endpoint) =>
      originalRequest.url?.includes(endpoint)
    );

    if (status === 401 && !isAuthEndpoint && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');

        if (!refreshToken) {
          throw new Error('Refresh token unavailable');
        }

        // Share one refresh request across concurrent 401 responses
        if (!refreshPromise) {
          refreshPromise = axios
            .post(
              `${API_URL}/auth/refresh-token`,
              { refreshToken },
              {
                headers: {
                  'Content-Type': 'application/json',
                  Accept: 'application/json',
                },
                withCredentials: true,
              }
            )
            .then(({ data }) => {
              if (!data?.token || !data?.refreshToken) {
                throw new Error('Invalid refresh response');
              }

              localStorage.setItem('accessToken', data.token);
              localStorage.setItem('token', data.token);
              localStorage.setItem('refreshToken', data.refreshToken);
              axiosInstance.defaults.headers.common.Authorization = `Bearer ${data.token}`;

              return data.token;
            })
            .finally(() => {
              refreshPromise = null;
            });
        }

        const newToken = await refreshPromise;

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        clearAuthData();

        try {
          if (store && typeof store.dispatch === 'function') {
            store.dispatch(logoutUser());
          }
        } catch (dispatchError) {
          console.warn('[API] Could not dispatch logout action:', dispatchError);
        }

        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.replace('/login?session=expired');
        }

        return Promise.reject({
          message: 'Session expired - please login again',
          status: 401,
          data: error.response?.data,
          original: refreshError,
        });
      }
    }

    // Normalize common HTTP error messages while preserving payload
    const fallbackMessages = {
      403: 'You do not have permission to perform this action',
      404: 'Resource not found',
      429: 'Too many requests - please slow down',
    };

    const message =
      error.response?.data?.message ||
      (status >= 500
        ? 'Server error - please try again later'
        : fallbackMessages[status] || error.message || 'Request failed');

    if (status >= 500) {
      console.error('[API] Server Error:', status, error.response?.data);
    } else if (status === 403 || status === 404 || status === 429) {
      console.warn(`[API] HTTP ${status}:`, error.response?.data || originalRequest.url);
    }

    return Promise.reject({
      message,
      status,
      data: error.response?.data,
      retryAfter: status === 429 ? error.response?.headers?.['retry-after'] : undefined,
      original: error,
    });
  }
);

// HELPER METHODS
export const isAuthenticated = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    sessionStorage.getItem('accessToken');
  return Boolean(token);
};

export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  } catch {
    return null;
  }
};

export const updateAuthToken = (token) => {
  if (token) {
    axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;
    localStorage.setItem('accessToken', token);
    localStorage.setItem('token', token);
  } else {
    delete axiosInstance.defaults.headers.common.Authorization;
  }
};

export const clearAuthData = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  sessionStorage.removeItem('accessToken');
  sessionStorage.removeItem('user');
  delete axiosInstance.defaults.headers.common.Authorization;
};

export default axiosInstance;