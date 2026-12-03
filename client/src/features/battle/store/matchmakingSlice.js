import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Queue status
  isInQueue: false,
  queueStatus: 'idle', // idle | searching | found | timeout
  queueTime: 0,
  estimatedWait: null,
  playersInQueue: 0,
  
  // Match result
  matchFound: false,
  battleId: null,
  
  // Challenge
  incomingChallenge: null,
  outgoingChallenge: null,
  
  // Preferences
  preferences: {
    language: null,
    difficulty: null,
    mode: 'quick' // quick | ranked | practice
  },
  
  // UI
  loading: false,
  error: null
};

const matchmakingSlice = createSlice({
  name: 'matchmaking',
  initialState,
  reducers: {
    // Set queue status
    setQueueStatus: (state, action) => {
      const { status, queueTime, estimatedWait, playersInQueue } = action.payload;
      state.queueStatus = status;
      state.isInQueue = status === 'searching';
      if (queueTime !== undefined) state.queueTime = queueTime;
      if (estimatedWait !== undefined) state.estimatedWait = estimatedWait;
      if (playersInQueue !== undefined) state.playersInQueue = playersInQueue;
    },
    
    // Match found
    setMatchFound: (state, action) => {
      state.matchFound = true;
      state.battleId = action.payload.battleId;
      state.queueStatus = 'found';
      state.isInQueue = false;
    },
    
    // Set preferences
    setPreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    
    // Challenge received
    setChallengeReceived: (state, action) => {
      state.incomingChallenge = action.payload;
    },
    
    // Clear challenge
    clearChallenge: (state) => {
      state.incomingChallenge = null;
      state.outgoingChallenge = null;
    },
    
    // Set outgoing challenge
    setOutgoingChallenge: (state, action) => {
      state.outgoingChallenge = action.payload;
    },
    
    // Set loading
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    
    // Set error
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    
    // Reset matchmaking
    resetMatchmaking: () => initialState
  }
});

export const {
  setQueueStatus,
  setMatchFound,
  setPreferences,
  setChallengeReceived,
  clearChallenge,
  setOutgoingChallenge,
  setLoading,
  setError,
  resetMatchmaking
} = matchmakingSlice.actions;

export default matchmakingSlice.reducer;