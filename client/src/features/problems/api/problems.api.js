import api from '@/shared/services/axios';

export const problemsAPI = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/problems', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/problems/${id}`);
    return data;
  },

  getBySlug: async (slug) => {
    const { data } = await api.get(`/problems/slug/${slug}`);
    return data;
  },

  submit: async (id, code, language) => {
    const { data } = await api.post(`/problems/${id}/submit`, { code, language });
    return data;
  },

  getCategories: async () => {
    const { data } = await api.get('/problems/metadata/categories');
    return data;
  },

  getTags: async () => {
    const { data } = await api.get('/problems/metadata/tags');
    return data;
  }
};