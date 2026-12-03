// client/src/features/auth/store/authSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "../api/authApi";
import { clearAuthData, updateAuthToken } from "@/shared/services/axios";

// Safe API error extraction compatible with Axios interceptor + raw Axios errors
const getApiErrorMessage = (error, fallback) => {
  const payload = error?.data || error?.response?.data;

  const extractedMessage =
    (Array.isArray(payload?.message) ? payload.message[0] : payload?.message) ||
    payload?.error ||
    (Array.isArray(payload?.errors) ? payload.errors[0]?.message : null) ||
    error?.response?.statusText ||
    error?.message;

  return extractedMessage || fallback;
};

// Safe JSON parser for persisted user data
const getStoredUser = () => {
  try {
    const rawUser = localStorage.getItem("user");
    return rawUser ? JSON.parse(rawUser) : null;
  } catch (error) {
    console.warn("[Auth] Corrupted user data in localStorage, clearing:", error);
    localStorage.removeItem("user");
    return null;
  }
};

// Persist tokens and user consistently across storage keys
const persistAuthSession = (data) => {
  const token = data?.token || data?.accessToken;
  const userPayload = data?.user || data;

  if (token) {
    updateAuthToken(token);
  }

  if (data?.refreshToken) {
    localStorage.setItem("refreshToken", data.refreshToken);
  }

  if (userPayload) {
    localStorage.setItem("user", JSON.stringify(userPayload));
  }
};

export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await authApi.login(credentials);
      persistAuthSession(data);
      return data;
    } catch (error) {
      return rejectWithValue(getApiErrorMessage(error, "Login failed"));
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const { confirmPassword, ...registerPayload } = userData;
      const data = await authApi.register(registerPayload);
      persistAuthSession(data);
      return data;
    } catch (error) {
      return rejectWithValue(
        getApiErrorMessage(error, "Registration failed")
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.warn("[Auth] Logout API failed:", error);
    } finally {
      clearAuthData();
    }
  }
);

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const data = await authApi.getCurrentUser();
      const userPayload = data?.user || data;
      if (userPayload) {
        localStorage.setItem("user", JSON.stringify(userPayload));
      }
      return data;
    } catch (error) {
      return rejectWithValue(
        getApiErrorMessage(error, "Failed to get user")
      );
    }
  }
);

const initialToken =
  localStorage.getItem("accessToken") ||
  localStorage.getItem("token") ||
  null;

const initialState = {
  user: getStoredUser(),
  token: initialToken,
  isAuthenticated: Boolean(initialToken),
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    setUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      localStorage.setItem("user", JSON.stringify(action.payload));
    },
    setToken: (state, action) => {
      state.token = action.payload;
      if (action.payload) {
        updateAuthToken(action.payload);
      } else {
        clearAuthData();
        state.isAuthenticated = false;
      }
    },
    setCredentials: (state, action) => {
      const token = action.payload.token || action.payload.accessToken;
      const userPayload = action.payload.user || action.payload;

      state.user = userPayload;
      state.token = token;
      state.isAuthenticated = Boolean(token);
      state.error = null;

      persistAuthSession(action.payload);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      state.isAuthenticated = false;
      state.isLoading = false;

      clearAuthData();
    },
  },
  extraReducers: (builder) => {
    builder
      // Login Lifecycle
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || action.payload;
        state.token = action.payload.token || action.payload.accessToken;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed";
      })

      // Registration Lifecycle
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || action.payload;
        state.token = action.payload.token || action.payload.accessToken;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed";
      })

      // Logout Lifecycle
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.error = null;
        state.isAuthenticated = false;
        state.isLoading = false;
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.error = null;
        state.isAuthenticated = false;
        state.isLoading = false;
        clearAuthData();
      })

      // Profile Sync Lifecycle
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = action.payload || "Authentication failed";

        clearAuthData();
      });
  },
});

export const {
  clearError,
  setLoading,
  setError,
  setUser,
  setToken,
  setCredentials,
  logout,
} = authSlice.actions;

export default authSlice.reducer;