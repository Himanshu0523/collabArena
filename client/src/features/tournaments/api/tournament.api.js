import api from '@/shared/services/axios';

export const tournamentAPI = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/tournaments', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/tournaments/${id}`);
    return data;
  },

  register: async (id) => {
    const { data } = await api.post(`/tournaments/${id}/register`);
    return data;
  }
};