import api from '@/shared/services/axios';

export const notificationAPI = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/notifications', { params });
    return data;
  },

  markAsRead: async (id) => {
    const { data } = await api.put(`/notifications/${id}/read`);
    return data;
  },

  markAllAsRead: async () => {
    const { data } = await api.put('/notifications/read-all');
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/notifications/${id}`);
    return data;
  }
};