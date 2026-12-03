import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Battle info
  battleId: null,
  status: 'idle', // idle | waiting | countdown | in_progress | ended
  
  // Problem
  problem: null,
  
  // Players
  player: {
    id: null,
    username: null,
    avatar: null,
    elo: null,
    code: '',
    language: 'javascript',
    progress: 0, // 0-100
    submitted: false,
    results: null
  },
  
  opponent: {
    id: null,
    username: null,
    avatar: null,
    elo: null,
    code: '',
    language: 'javascript',
    progress: 0,
    submitted: false,
    results: null
  },
  
  // Timer
  timeRemaining: 1800, // 30 minutes in seconds
  timeElapsed: 0,
  
  // Chat
  messages: [],
  
  // UI State
  loading: false,
  error: null,
  showResults: false
};

const battleSlice = createSlice({
  name: 'battle',
  initialState,
  reducers: {
    // Initialize battle
    setBattle: (state, action) => {
      const { battleId, problem, player, opponent } = action.payload;
      state.battleId = battleId;
      state.problem = problem;
      state.player.id = player.id;
      state.player.username = player.username;
      state.player.avatar = player.avatar;
      state.player.elo = player.elo;
      state.opponent.id = opponent.id;
      state.opponent.username = opponent.username;
      state.opponent.avatar = opponent.avatar;
      state.opponent.elo = opponent.elo;
      state.status = 'countdown';
      state.timeRemaining = action.payload.timeLimit || 1800;
    },
    
    // Update player's code
    updatePlayerCode: (state, action) => {
      state.player.code = action.payload.code;
      state.player.language = action.payload.language || state.player.language;
    },
    
    // Update opponent's code
    updateOpponentCode: (state, action) => {
      state.opponent.code = action.payload.code;
      state.opponent.language = action.payload.language || state.opponent.language;
    },
    
    // Update player progress
    setPlayerProgress: (state, action) => {
      state.player.progress = action.payload;
    },
    
    // Update opponent progress
    setOpponentProgress: (state, action) => {
      state.opponent.progress = action.payload;
    },
    
    // Set battle status
    setBattleStatus: (state, action) => {
      state.status = action.payload;
      
      if (action.payload === 'in_progress') {
        state.player.code = '';
        state.opponent.code = '';
        state.player.submitted = false;
        state.opponent.submitted = false;
      }
      
      if (action.payload === 'ended') {
        state.showResults = true;
      }
    },
    
    // Update timer
    updateTimer: (state, action) => {
      state.timeRemaining = action.payload;
      state.timeElapsed = state.timeRemaining > 0 ? 1800 - state.timeRemaining : 1800;
    },
    
    // Player submission
    setPlayerSubmission: (state, action) => {
      state.player.submitted = true;
      state.player.results = action.payload;
    },
    
    // Opponent submission
    setOpponentSubmission: (state, action) => {
      state.opponent.submitted = true;
      state.opponent.results = action.payload;
    },
    
    // Set submission results
    setSubmissionResult: (state, action) => {
      state.player.results = action.payload.playerResults;
      state.opponent.results = action.payload.opponentResults;
      state.showResults = true;
    },
    
    // Add chat message
    addChatMessage: (state, action) => {
      state.messages.push({
        id: Date.now(),
        ...action.payload,
        timestamp: action.payload.timestamp || new Date().toISOString()
      });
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
    
    // Reset battle
    resetBattle: () => initialState,
    
    // Hide results
    hideResults: (state) => {
      state.showResults = false;
    }
  }
});

export const {
  setBattle,
  updatePlayerCode,
  updateOpponentCode,
  setPlayerProgress,
  setOpponentProgress,
  setBattleStatus,
  updateTimer,
  setPlayerSubmission,
  setOpponentSubmission,
  setSubmissionResult,
  addChatMessage,
  setLoading,
  setError,
  resetBattle,
  hideResults
} = battleSlice.actions;

export default battleSlice.reducer;