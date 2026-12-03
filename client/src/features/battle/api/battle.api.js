// features/battle/api/battle.api.js
import axios from '@/shared/services/axios';

export const battleAPI = {
  // Create a new battle
  createBattle: async (config) => {
    const { data } = await axios.post('/battles', config);
    return data;
  },

  // Get battle by ID
  getBattle: async (battleId) => {
    const { data } = await axios.get(`/battles/${battleId}`);
    return data;
  },

  // Submit code during battle
  submitCode: async (battleId, code, language) => {
    const { data } = await axios.post(`/battles/${battleId}/submit`, {
      code,
      language
    });
    return data;
  },

  // Get battle results
  getBattleResults: async (battleId) => {
    const { data } = await axios.get(`/battles/${battleId}/results`);
    return data;
  },

  // End battle
  endBattle: async (battleId) => {
    const { data } = await axios.post(`/battles/${battleId}/end`);
    return data;
  },

  // Get user's battle history
  getBattleHistory: async (userId, page = 1) => {
    const { data } = await axios.get(`/battles/history/${userId}`, {
      params: { page }
    });
    return data;
  }
};