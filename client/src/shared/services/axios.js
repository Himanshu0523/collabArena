
import axios from "axios";
import { env } from "@/app/config/env";

const API_URL = (
  env?.apiUrl ||
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  "http://localhost:5000/api"
).replace(/\/+$/, "");

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  // Your current backend sends refreshToken in the request body.
  // Enable cookie credentials when the backend actually uses cookies.
  withCredentials: false,
});

const getStorage = () => {
  if (typeof window === "undefined") return null;
  return window.localStorage;
};

const getSessionStorage = () => {
  if (typeof window === "undefined") return null;
  return window.sessionStorage;
};

const readToken = () => {
  try {
    const local = getStorage();
    const session = getSessionStorage();

    return (
      local?.getItem("accessToken") ||
      local?.getItem("token") ||
      session?.getItem("accessToken") ||
      null
    );
  } catch {
    return null;
  }
};

export const getRefreshToken = () => {
  try {
    return getStorage()?.getItem("refreshToken") || null;
  } catch {
    return null;
  }
};

export const clearAuthData = () => {
  try {
    const local = getStorage();
    const session = getSessionStorage();

    local?.removeItem("accessToken");
    local?.removeItem("token");
    local?.removeItem("refreshToken");
    local?.removeItem("user");

    session?.removeItem("accessToken");
    session?.removeItem("user");

    delete axiosInstance.defaults.headers.common.Authorization;
  } catch (error) {
    console.error("[API] Could not clear authentication storage:", error);
  }
};

export const updateAuthToken = (token) => {
  if (!token) {
    delete axiosInstance.defaults.headers.common.Authorization;
    return;
  }

  axiosInstance.defaults.headers.common.Authorization = `Bearer ${token}`;

  try {
    getStorage()?.setItem("accessToken", token);
    getStorage()?.setItem("token", token);
  } catch (error) {
    console.error("[API] Could not persist access token:", error);
  }
};

export const isAuthenticated = () => Boolean(readToken());

export const getCurrentUser = () => {
  try {
    const local = getStorage();
    const session = getSessionStorage();
    const value = local?.getItem("user") || session?.getItem("user");

    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

const AUTH_ENDPOINTS = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh-token",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/logout",
];

const isAuthEndpoint = (url = "") =>
  AUTH_ENDPOINTS.some((endpoint) => url.includes(endpoint));

let refreshPromise = null;

const refreshAccessToken = async () => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new Error("Refresh token is unavailable");
  }

  // Use raw Axios so the refresh request cannot recursively
  // trigger this instance's response interceptor.
  const { data } = await axios.post(
    `${API_URL}/auth/refresh-token`,
    { refreshToken },
    {
      timeout: 15000,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    }
  );

  if (!data?.token || !data?.refreshToken) {
    throw new Error("Invalid token refresh response from server");
  }

  updateAuthToken(data.token);

  try {
    getStorage()?.setItem("refreshToken", data.refreshToken);
  } catch (error) {
    console.error("[API] Could not persist refresh token:", error);
    throw error;
  }

  return data.token;
};

// REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
  (config) => {
    const token = readToken();

    config.headers = config.headers || {};

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    config.headers["X-Request-ID"] =
      `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

    if (import.meta.env.DEV) {
      console.log(
        `[API] ${config.method?.toUpperCase()} ${config.url}`
      );
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
axiosInstance.interceptors.response.use(
  (response) => {
    if (import.meta.env.DEV) {
      console.log(
        `[API] Response ${response.status} from ${response.config.url}`
      );
    }

    return response;
  },

  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (!error.response) {
      return Promise.reject({
        message: "Network error. Check your connection and try again.",
        status: null,
        data: null,
        original: error,
      });
    }

    if (!originalRequest) {
      return Promise.reject({
        message:
          error.response?.data?.message ||
          error.message ||
          "Request failed",
        status,
        data: error.response?.data,
        original: error,
      });
    }

    const shouldRefresh =
      status === 401 &&
      !isAuthEndpoint(originalRequest.url) &&
      !originalRequest._retry;

    if (shouldRefresh) {
      originalRequest._retry = true;

      try {
        if (!refreshPromise) {
          refreshPromise = refreshAccessToken().finally(() => {
            refreshPromise = null;
          });
        }

        const newToken = await refreshPromise;

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        clearAuthData();

        if (
          typeof window !== "undefined" &&
          window.location.pathname !== "/login"
        ) {
          window.location.replace("/login?session=expired");
        }

        return Promise.reject({
          message: "Your session has expired. Please log in again.",
          status: 401,
          data: error.response?.data,
          original: refreshError,
        });
      }
    }

    const fallbackMessages = {
      400: "Invalid request. Please check the submitted information.",
      401: "Invalid or expired authentication.",
      403: "You do not have permission to perform this action.",
      404: "Requested resource was not found.",
      409: "This request conflicts with existing data.",
      422: "Submitted information could not be processed.",
      429: "Too many requests. Please try again later.",
    };

    const serverMessage = error.response?.data?.message;
    const message =
      (Array.isArray(serverMessage) ? serverMessage[0] : serverMessage) ||
      error.response?.data?.error ||
      (status >= 500
        ? "Server error. Please try again later."
        : fallbackMessages[status] || error.message || "Request failed.");

    if (import.meta.env.DEV) {
      console.error(`[API] HTTP ${status}:`, error.response?.data);
    }

    return Promise.reject({
      message,
      status,
      data: error.response?.data,
      retryAfter:
        status === 429
          ? error.response?.headers?.["retry-after"]
          : undefined,
      original: error,
    });
  }
);

export default axiosInstance;
