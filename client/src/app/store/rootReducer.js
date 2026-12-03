import { combineReducers } from '@reduxjs/toolkit';

import authReducer from '@/features/auth/store/authSlice';
import battleReducer from '@/features/battle/store/battleSlice';
import matchmakingReducer from "@/features/battle/store/matchmakingSlice";

const rootReducer = combineReducers({
  auth: authReducer,
  battle: battleReducer,
  matchmaking: matchmakingReducer,
  // Add other reducers here as you build features
});

export default rootReducer;