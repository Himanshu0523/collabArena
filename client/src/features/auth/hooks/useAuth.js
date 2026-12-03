import { useSelector, useDispatch } from "react-redux";
import { useCallback, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useToast } from "../../../shared/components/Toast/ToastContext";

import {
  loginUser,
  registerUser,
  logoutUser,
  clearError,
  getCurrentUser,
  setUser,
} from "../store/authSlice";
import { authApi } from "../api/authApi";
import { profileApi } from "../../profile/api/profileApi";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { user, isAuthenticated, isLoading, error, token } = useSelector(
    (state) => state.auth
  );

  const getErrorMessage = (err, fallback) =>
    typeof err === "string" ? err : err?.message || fallback;

  const getPostLoginPath = useCallback(() => {
    const requestedPath = location.state?.from?.pathname;
    if (
      typeof requestedPath === "string" &&
      requestedPath.startsWith("/") &&
      !requestedPath.startsWith("//") &&
      !["/login", "/register", "/forgot-password"].includes(requestedPath)
    ) {
      return requestedPath;
    }
    return "/dashboard";
  }, [location.state]);

  const login = useCallback(
    async (credentials) => {
      try {
        const result = await dispatch(loginUser(credentials)).unwrap();
        toast.success("Welcome back!", {
          position: "top-right",
          autoClose: 3000,
        });
        navigate(getPostLoginPath(), { replace: true });
        return { success: true, data: result };
      } catch (err) {
        const message = getErrorMessage(err, "Login failed.");
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [dispatch, navigate, toast, getPostLoginPath]
  );

  const register = useCallback(
    async (userData) => {
      try {
        const result = await dispatch(registerUser(userData)).unwrap();
        toast.success("Account created successfully!", {
          position: "top-right",
          autoClose: 3000,
        });
        navigate("/dashboard", { replace: true });
        return { success: true, data: result };
      } catch (err) {
        const message = getErrorMessage(err, "Registration failed.");
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [dispatch, navigate, toast]
  );

  const logout = useCallback(
    async (redirectPath = "/login") => {
      try {
        await dispatch(logoutUser()).unwrap();
        toast.info("Logged out successfully", { position: "top-right" });
      } catch (err) {
        console.error("[AUTH] Logout failed:", err);
      } finally {
        // logoutUser owns token/user storage cleanup.
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.removeItem("battleState");
        }
        navigate(redirectPath, { replace: true });
      }
    },
    [dispatch, navigate, toast]
  );

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  const refreshUser = useCallback(async () => {
    try {
      const result = await dispatch(getCurrentUser()).unwrap();
      return { success: true, data: result };
    } catch (err) {
      const message = getErrorMessage(err, "Failed to refresh user.");
      if (err?.status === 401) {
        navigate("/login?session=expired", { replace: true });
      }
      return { success: false, error: message };
    }
  }, [dispatch, navigate]);

  const updateUser = useCallback(
    async (userData) => {
      try {
        const response = await profileApi.updateProfile(userData);
        const updatedUser =
          response?.user || response?.profile || response?.data?.user ||
          response?.data?.profile || response?.data || response;
        if (!updatedUser || typeof updatedUser !== "object") {
          throw new Error("Profile update returned an invalid response.");
        }
        dispatch(setUser(updatedUser));
        if (typeof localStorage !== "undefined") {
          localStorage.setItem("user", JSON.stringify(updatedUser));
        }
        toast.success("Profile updated successfully");
        return { success: true, data: response };
      } catch (err) {
        const message = getErrorMessage(err, "Failed to update profile.");
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [dispatch, toast]
  );

  const changePassword = useCallback(async () => {
    const message =
      "Password change is not available yet because the backend auth API does not expose a change-password endpoint.";
    toast.error(message);
    return { success: false, error: message };
  }, [toast]);

  const requestPasswordReset = useCallback(
    async (email) => {
      try {
        await authApi.forgotPassword(email);
        toast.success("If the account exists, password reset instructions will be sent.", {
          autoClose: 5000,
        });
        return { success: true };
      } catch (err) {
        const message = getErrorMessage(err, "Failed to submit password reset request.");
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [toast]
  );

  const resetPassword = useCallback(
    async (resetToken, newPassword) => {
      try {
        await authApi.resetPassword(resetToken, newPassword);
        toast.success("Password reset successfully. Please log in.");
        navigate("/login", { replace: true });
        return { success: true };
      } catch (err) {
        const message = getErrorMessage(err, "Failed to reset password.");
        toast.error(message);
        return { success: false, error: message };
      }
    },
    [navigate, toast]
  );

  const hasRole = useCallback(
    (role) => Boolean(user && (user.roles?.includes(role) || user.role === role)),
    [user]
  );

  const hasPermission = useCallback(
    (permission) => Boolean(user?.permissions?.includes(permission)),
    [user]
  );

  const displayName = useMemo(
    () => user?.displayName || user?.name || user?.username || user?.email || "Guest",
    [user]
  );

  const roles = useMemo(
    () => ({
      isAdmin: Boolean(user?.roles?.includes("admin") || user?.role === "admin"),
      isModerator: Boolean(
        user?.roles?.includes("moderator") || user?.role === "moderator"
      ),
    }),
    [user]
  );

  const isTokenExpired = useCallback(() => {
    if (!token) return true;
    try {
      const encoded = token.split(".")[1]?.replace(/-/g, "+").replace(/_/g, "/");
      if (!encoded) return true;
      const payload = JSON.parse(atob(encoded.padEnd(Math.ceil(encoded.length / 4) * 4, "=")));
      return !payload.exp || payload.exp * 1000 <= Date.now();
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
