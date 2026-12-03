// src/features/auth/api/authApi.js
import axios from "../../../shared/services/axios";

const BASE_URL = '/auth';

export const authApi = {
    login: async (credentials) => {
        const response = await axios.post(`${BASE_URL}/login`, credentials);
        return response.data;
    },

    register: async (userData) => {
        const response = await axios.post(`${BASE_URL}/register`, userData);
        return response.data;
    },

    loginWithOAuth: async (provider, token) => {
        const { data } = await axios.post(`${BASE_URL}/oauth/${provider}`, { token });
        return data;
    },

    logout: async () => {
        const response = await axios.post(`${BASE_URL}/logout`);
        return response.data;
    },

    refreshToken: async () => {
        const response = await axios.post(`${BASE_URL}/refresh-token`);
        return response.data;
    },

    getCurrentUser: async () => {
        const response = await axios.get(`${BASE_URL}/me`);
        return response.data;
    },

    forgotPassword: async (email) => {
        const { data } = await axios.post(`${BASE_URL}/forgot-password`, { email });
        return data;
    },

    resetPassword: async (token, password) => {
        const { data } = await axios.post(`${BASE_URL}/reset-password`, { token, password });
        return data;
    },
};