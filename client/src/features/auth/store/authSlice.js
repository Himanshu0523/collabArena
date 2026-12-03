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
  updateAuthToken(data.token);
  if (data.refreshToken) localStorage.setItem("refreshToken", data.refreshToken);
  if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
};

<<<<<<< HEAD
const buildRegisterPayload = (userData) => {
  if (!userData || typeof userData !== "object") {
    return userData;
  }

  return Object.fromEntries(
    Object.entries(userData).filter(([key]) => key !== "confirmPassword")
  );
};

// LOGIN
=======
>>>>>>> 366320ae764067285b7f76d574f88369d7b593c1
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

export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
<<<<<<< HEAD
      const registerPayload = buildRegisterPayload(userData);
      const data = await authApi.register(registerPayload);
=======
      const { confirmPassword, ...payload } = userData;
      const data = await authApi.register(payload);
>>>>>>> 366320ae764067285b7f76d574f88369d7b593c1
      persistSession(data);
      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, "Registration failed."));
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  try {
    await authApi.logout();
  } catch (error) {
    console.warn("[AUTH] Backend logout failed:", error);
  } finally {
    clearAuthData();
  }
});

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      return await authApi.getCurrentUser();
    } catch (error) {
      const status = error?.status ?? error?.response?.status ?? null;
      if (status === 401) clearAuthData();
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
      state.isLoading = Boolean(action.payload);
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    // Reducers stay pure. Persist browser state in thunks or calling effects.
    setUser: (state, action) => {
<<<<<<< HEAD
      state.user = action.payload;
=======
      state.user = action.payload || null;
      state.isAuthenticated = Boolean(state.token && state.user);
>>>>>>> 366320ae764067285b7f76d574f88369d7b593c1
    },
    setToken: (state, action) => {
<<<<<<< HEAD
      state.token = action.payload;
      state.isAuthenticated = Boolean(action.payload);
=======
      state.token = action.payload || null;
      state.isAuthenticated = Boolean(state.token && state.user);
>>>>>>> 366320ae764067285b7f76d574f88369d7b593c1
    },
    setCredentials: (state, action) => {
      const payload = action.payload || {};
      state.user = payload.user || null;
      state.token = payload.token || null;
<<<<<<< HEAD
      state.isAuthenticated = Boolean(payload.token);
=======
      state.isAuthenticated = Boolean(state.token && state.user);
>>>>>>> 366320ae764067285b7f76d574f88369d7b593c1
      state.error = null;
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
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || null;
        state.token = action.payload.token || null;
        state.isAuthenticated = Boolean(state.token);
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed.";
      })
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user || null;
        state.token = action.payload.token || null;
        state.isAuthenticated = Boolean(state.token);
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Registration failed.";
      })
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
<<<<<<< HEAD
      .addCase(logoutUser.rejected, (state) => {
        state.user = null;
        state.token = null;
        state.error = null;
        state.isAuthenticated = false;
        state.isLoading = false;
      })

      // CURRENT USER
=======
>>>>>>> 366320ae764067285b7f76d574f88369d7b593c1
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload?.user || action.payload?.data?.user || action.payload;
        state.isAuthenticated = Boolean(state.token);
        state.error = null;
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        if (action.payload?.status === 401) {
          state.user = null;
          state.token = null;
          state.isAuthenticated = false;
        }
        state.error =
          action.payload?.message || action.payload || "Failed to authenticate.";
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
