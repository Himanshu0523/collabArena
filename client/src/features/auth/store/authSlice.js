// client/src/features/auth/store/authSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "../api/authApi";
import {
  clearAuthData,
  getCurrentUser as getStoredUser,
  updateAuthToken,
} from "@/shared/services/axios";

const getErrorMessage = (error, fallback) => {
  const message =
    error?.message ||
    error?.data?.message ||
    error?.response?.data?.message ||
    error?.response?.data?.error;

  return Array.isArray(message) ? message[0] : message || fallback;
};

const persistSession = (data) => {
  if (!data?.token) {
    throw new Error("Authentication response did not contain an access token.");
  }

  const user = data.user || null;

  updateAuthToken(data.token);

  if (data.refreshToken) {
    localStorage.setItem("refreshToken", data.refreshToken);
  }

  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }

  return user;
};

// LOGIN
export const loginUser = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await authApi.login(credentials);
      persistSession(data);
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Login failed."));
    }
  }
);

// REGISTER
export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      const { confirmPassword, ...registerPayload } = userData;
      const data = await authApi.register(registerPayload);
      persistSession(data);
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Registration failed."));
    }
  }
);

// LOGOUT
export const logoutUser = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.warn("[AUTH] Backend logout failed:", error);
    } finally {
      clearAuthData();
    }
  }
);

// GET CURRENT USER
export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.getCurrentUser();
    } catch (error) {
      const status = error?.status ?? error?.response?.status ?? null;

      // Perform storage cleanup in the thunk, never inside a Redux reducer
      if (status === 401) {
        clearAuthData();
      }

      return rejectWithValue({
        message: getErrorMessage(error, "Failed to load user."),
        status,
      });
    }
  }
);

const initialToken =
  typeof localStorage !== "undefined"
    ? localStorage.getItem("accessToken") || localStorage.getItem("token")
    : null;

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
      state.isAuthenticated = Boolean(action.payload);
      if (typeof localStorage !== "undefined") {
        if (action.payload) {
          localStorage.setItem("user", JSON.stringify(action.payload));
        } else {
          localStorage.removeItem("user");
        }
      }
    },

    setToken: (state, action) => {
      state.token = action.payload;
      state.isAuthenticated = Boolean(action.payload);
      updateAuthToken(action.payload);
    },

    setCredentials: (state, action) => {
      const payload = action.payload || {};
      const user = payload.user || null;
      const token = payload.token || null;

      state.user = user;
      state.token = token;
      state.isAuthenticated = Boolean(token);
      state.error = null;

      if (token) {
        updateAuthToken(token);
      }
      if (payload.refreshToken && typeof localStorage !== "undefined") {
        localStorage.setItem("refreshToken", payload.refreshToken);
      }
      if (user && typeof localStorage !== "undefined") {
        localStorage.setItem("user", JSON.stringify(user));
      }
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      state.isAuthenticated = false;
      state.isLoading = false;
    },
  },

  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || null;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed.";
      })

      // REGISTER
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || null;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed.";
      })

      // LOGOUT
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

      // CURRENT USER
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;

        const status = action.payload?.status;

        // Only a confirmed 401 should invalidate the Redux session here.
        // Network errors and 5xx errors should not erase a valid local session.
        if (status === 401) {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
        }

        state.error =
          action.payload?.message ||
          action.payload ||
          "Failed to authenticate.";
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