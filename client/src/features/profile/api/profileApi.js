import axios from "../../../shared/services/axios";

// Must match the gateway proxy path: /api/users -> user-service
const BASE_URL = '/users';

export const profileApi = {
    getUserStats: async () => {
        const response = await axios.get(`${BASE_URL}/stats`);
        return response.data;
    },

    getProfile: async (username) => {
        const response = await axios.get(`${BASE_URL}/profile/${username}`);
        return response.data;
    },

    updateProfile: async (profileData) => {
        const response = await axios.put(`${BASE_URL}/profile`, profileData);
        return response.data;
    },
};
