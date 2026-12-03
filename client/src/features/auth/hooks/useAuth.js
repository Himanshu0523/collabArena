import { useSelector, useDispatch } from "react-redux";
import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../../shared/components/Toast/Toast";

import {
  loginUser,
  registerUser,
  logoutUser,
  clearError,
  getCurrentUser,
  setUser,
  logout as logoutAction,
} from "../store/authSlice";

import { authApi } from "../api/authApi";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toast = useToast();

  const authState = useSelector((state) => state.auth);

  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    token,
  } = authState;

  // Helper to safely unpack string or object errors
  const getErrorMessage = (err, fallback) => {
    if (typeof err === "string") return err;
    return err?.message || fallback;
  };

  // 1. User Login Flow
  const login = useCallback(
    async (credentials) => {
      try {
        const result = await dispatch(loginUser(credentials)).unwrap();

        toast.success("Welcome back!", {
          position: "top-right",
          autoClose: 3000,
        });

        // Safe check for both direct user models or nested objects
        const onboardingComplete = result?.user?.onboardingComplete ?? result?.onboardingComplete;

        if (onboardingComplete) {
          navigate("/dashboard");
        } else {
          navigate("/onboarding");
        }

        return { success: true, data: result };
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Login failed");
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, navigate, toast]
  );

  // 2. User Registration Flow
  const register = useCallback(
    async (userData) => {
      try {
        const result = await dispatch(registerUser(userData)).unwrap();

        toast.success("Account created successfully!", {
          position: "top-right",
          autoClose: 3000,
        });

        navigate("/dashboard");

        return { success: true, data: result };
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Registration failed");
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, navigate, toast]
  );

  // 3. User Logout Flow
  const logout = useCallback(
    async (redirectPath = "/login") => {
      try {
        await dispatch(logoutUser()).unwrap();
        toast.info("Logged out successfully", { position: "top-right" });
      } catch (err) {
        console.error("Logout error:", err);
      } finally {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        localStorage.removeItem("user");
        sessionStorage.removeItem("battleState");

        dispatch(logoutAction());

        navigate(redirectPath, { replace: true });
      }
    },
    [dispatch, navigate, toast]
  );

  // 4. Utility to Clear Global Auth Redux Errors
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // 5. Profile Token Sync Check
  const refreshUser = useCallback(async () => {
    try {
      const result = await dispatch(getCurrentUser()).unwrap();
      return { success: true, data: result };
    } catch (err) {
      const errorMessage = getErrorMessage(err, "Failed to refresh user");

      if (err?.status === 401) {
        await logout();
      }

      return { success: false, error: errorMessage };
    }
  }, [dispatch, logout]);

  // 6. Profile Mutations (API Gateway passthrough fallback links)
  const updateUser = useCallback(
    async (userData) => {
      try {
        const data = await authApi.updateProfile(userData);
        dispatch(setUser(data));
        toast.success("Profile updated successfully");
        return { success: true, data };
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Failed to update profile");
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, toast]
  );

  const changePassword = useCallback(
    async (passwordData) => {
      try {
        await authApi.changePassword(passwordData);
        toast.success("Password changed successfully");
        return { success: true };
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Failed to change password");
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [toast]
  );

  // 7. Password Recovery API Flow
  const requestPasswordReset = useCallback(
    async (email) => {
      try {
        await authApi.forgotPassword(email);
        toast.success("Password reset email sent!", { autoClose: 5000 });
        return { success: true };
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Failed to send reset email");
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [toast]
  );

  const resetPassword = useCallback(
    async (token, newPassword) => {
      try {
        await authApi.resetPassword(token, newPassword);
        toast.success("Password reset successfully! Please login.");
        navigate("/login");
        return { success: true };
      } catch (err) {
        const errorMessage = getErrorMessage(err, "Failed to reset password");
        toast.error(errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [navigate, toast]
  );

  // 8. Permissions and Role Checking Helpers
  const hasRole = useCallback(
    (role) => {
      if (!user) return false;
      return user.roles?.includes(role) || user.role === role;
    },
    [user]
  );

  const hasPermission = useCallback(
    (permission) => {
      if (!user) return false;
      return user.permissions?.includes(permission) || false;
    },
    [user]
  );

  const displayName = useMemo(() => {
    if (!user) return "Guest";
    return user.displayName || user.name || user.username || user.email;
  }, [user]);

  // Memoized role values to avoid unnecessary re-renders across components
  const roles = useMemo(() => {
    return {
      isAdmin: user?.roles?.includes("admin") || user?.role === "admin",
      isModerator: user?.roles?.includes("moderator") || user?.role === "moderator",
    };
  }, [user]);

  // 9. Manual Expiry Evaluation Strategy
  const isTokenExpired = useCallback(() => {
    if (!token) return true;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  }, [token]);

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    token,
    displayName,

    login,
    register,
    logout,
    clearAuthError,
    refreshUser,
    updateUser,

    changePassword,
    requestPasswordReset,
    resetPassword,

    hasRole,
    hasPermission,
    isTokenExpired,

    isAdmin: roles.isAdmin,
    isModerator: roles.isModerator,
  };
};

export default useAuth;