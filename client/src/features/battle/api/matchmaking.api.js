import axios from '@/shared/services/axios';

export const matchmakingAPI = {
  // Join matchmaking queue
  joinQueue: async (preferences) => {
    const { data } = await axios.post('/matchmaking/join', preferences);
    return data;
  },

  // Leave matchmaking queue
  leaveQueue: async () => {
    const { data } = await axios.post('/matchmaking/leave');
    return data;
  },

  // Get queue status
  getQueueStatus: async () => {
    const { data } = await axios.get('/matchmaking/status');
    return data;
  },

  // Challenge specific player
  challengePlayer: async (playerId, config) => {
    const { data } = await axios.post(`/matchmaking/challenge/${playerId}`, config);
    return data;
  },

  // Accept challenge
  acceptChallenge: async (challengeId) => {
    const { data } = await axios.post(`/matchmaking/accept/${challengeId}`);
    return data;
  },

  // Decline challenge
  declineChallenge: async (challengeId) => {
    const { data } = await axios.post(`/matchmaking/decline/${challengeId}`);
    return data;
  }
};