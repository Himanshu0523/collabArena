import api from '@/shared/services/axios';

export const leaderboardAPI = {
  getTopPlayers: async (page = 1, limit = 100) => {
    const { data } = await api.get('/leaderboard/top', {
      params: { page, limit }
    });
    return data;
  },

  getPlayerRank: async (userId) => {
    const { data } = await api.get(`/leaderboard/rank/${userId}`);
    return data;
  }
};