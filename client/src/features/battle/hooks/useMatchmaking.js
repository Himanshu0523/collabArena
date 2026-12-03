// features/battle/hooks/useMatchmaking.js
import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { matchSocket } from '../websocket/matchSocket';
import { 
  setQueueStatus, 
  setPreferences,
  resetMatchmaking,
  setError 
} from '../store/matchmakingSlice';
import { matchmakingAPI } from '../api/matchmaking.api';

export const useMatchmaking = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const matchmaking = useSelector((state) => state.matchmaking);
  const { user } = useSelector((state) => state.auth);

  // Connect matchmaking socket
  useEffect(() => {
    const token = localStorage.getItem('token');
    matchSocket.connect(token);

    return () => {
      matchSocket.disconnect();
      dispatch(resetMatchmaking());
    };
  }, [dispatch]);

  // Navigate when match found
  useEffect(() => {
    if (matchmaking.matchFound && matchmaking.battleId) {
      navigate(`/arena/${matchmaking.battleId}`);
    }
  }, [matchmaking.matchFound, matchmaking.battleId, navigate]);

  // Join queue
  const joinQueue = useCallback(async (prefs = {}) => {
    try {
      dispatch(setPreferences(prefs));
      matchSocket.joinQueue({
        ...matchmaking.preferences,
        ...prefs,
        userId: user.id
      });
    } catch (error) {
      dispatch(setError(error.message));
    }
  }, [dispatch, matchmaking.preferences, user.id]);

  // Leave queue
  const leaveQueue = useCallback(() => {
    matchSocket.leaveQueue();
    dispatch(setQueueStatus({ status: 'idle' }));
  }, [dispatch]);

  // Challenge player
  const challengePlayer = useCallback(async (playerId, config) => {
    try {
      const result = await matchmakingAPI.challengePlayer(playerId, config);
      if (result.battleId) {
        navigate(`/arena/${result.battleId}`);
      }
    } catch (error) {
      dispatch(setError(error.message));
    }
  }, [dispatch, navigate]);

  // Quick match
  const quickMatch = useCallback(() => {
    joinQueue({ mode: 'quick' });
  }, [joinQueue]);

  // Ranked match
  const rankedMatch = useCallback(() => {
    joinQueue({ mode: 'ranked' });
  }, [joinQueue]);

  return {
    matchmaking,
    joinQueue,
    leaveQueue,
    challengePlayer,
    quickMatch,
    rankedMatch
  };
};