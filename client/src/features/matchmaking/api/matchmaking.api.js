import api from '@/shared/services/axios';

export const matchmakingAPI = {
  joinQueue: async (preferences) => {
    const { data } = await api.post('/matchmaking/join', preferences);
    return data;
  },

  leaveQueue: async () => {
    const { data } = await api.post('/matchmaking/leave');
    return data;
  },

  challengePlayer: async (playerId, config) => {
    const { data } = await api.post(`/matchmaking/challenge/${playerId}`, config);
    return data;
  },

  getQueueStats: async () => {
    const { data } = await api.get('/matchmaking/stats');
    return data;
  }
};