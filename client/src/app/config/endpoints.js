export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    OAUTH: (provider) => `/auth/oauth/${provider}`
  },

  BATTLES: {
    BASE: '/battles',
    BY_ID: (id) => `/battles/${id}`,
    SUBMIT: (id) => `/battles/${id}/submit`,
    RESULTS: (id) => `/battles/${id}/results`
  },

  MATCHMAKING: {
    JOIN: '/matchmaking/join',
    LEAVE: '/matchmaking/leave',
    CHALLENGE: (id) => `/matchmaking/challenge/${id}`
  },
  
  PROBLEMS: {
    BASE: '/problems',
    BY_ID: (id) => `/problems/${id}`
  }
};