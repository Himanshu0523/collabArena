
import api from "@/shared/services/axios";

const BASE_URL = "/auth";

export const authApi = {
  login: async (credentials) => {
    const { data } = await api.post(`${BASE_URL}/login`, credentials);
    return data;
  },

  register: async (userData) => {
    const { data } = await api.post(`${BASE_URL}/register`, userData);
    return data;
  },

  logout: async () => {
    const { data } = await api.post(`${BASE_URL}/logout`);
    return data;
  },

  refreshToken: async (refreshToken) => {
    if (!refreshToken) {
      throw new Error("Refresh token is required");
    }

    const { data } = await api.post(`${BASE_URL}/refresh-token`, {
      refreshToken,
    });

    return data;
  },

  getCurrentUser: async () => {
    const { data } = await api.get(`${BASE_URL}/me`);
    return data;
  },

  forgotPassword: async (email) => {
    const { data } = await api.post(`${BASE_URL}/forgot-password`, {
      email,
    });

    return data;
  },

  resetPassword: async (token, password) => {
    const { data } = await api.post(`${BASE_URL}/reset-password`, {
      token,
      password,
    });

    return data;
  },
};