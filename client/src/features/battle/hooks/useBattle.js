import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { battleSocket } from '../websocket/battleSocket';
import { 
  setBattle, 
  updatePlayerCode, 
  setPlayerProgress,
  setBattleStatus,
  resetBattle,
  setError 
} from '../store/battleSlice';
import { battleAPI } from '../api/battle.api';

export const useBattle = (battleId) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const battle = useSelector((state) => state.battle);
  const { user } = useSelector((state) => state.auth);

  // Initialize battle
  useEffect(() => {
    if (!battleId) return;

    const initBattle = async () => {
      try {
        dispatch(setLoading(true));
        const battleData = await battleAPI.getBattle(battleId);
        dispatch(setBattle(battleData));
        
        // Connect WebSocket
        const token = localStorage.getItem('token');
        battleSocket.connect(battleId, token);
      } catch (error) {
        dispatch(setError(error.message));
        navigate('/arena');
      }
    };

    initBattle();

    return () => {
      battleSocket.disconnect();
      dispatch(resetBattle());
    };
  }, [battleId, dispatch, navigate]);

  // Handle code change
  const handleCodeChange = useCallback((code, language) => {
    dispatch(updatePlayerCode({ code, language }));
    
    // Calculate progress (basic implementation)
    const progress = code.length > 10 ? Math.min(100, Math.floor(code.length / 10)) : 0;
    dispatch(setPlayerProgress(progress));
    
    // Emit to opponent (throttled in socket)
    battleSocket.emitCodeChange(code, language, progress);
  }, [dispatch]);

  // Submit solution
  const submitSolution = useCallback(async () => {
    try {
      dispatch(setBattleStatus('submitted'));
      battleSocket.submitSolution(battle.player.code, battle.player.language);
    } catch (error) {
      dispatch(setError(error.message));
    }
  }, [dispatch, battle.player.code, battle.player.language]);

  // Leave battle
  const leaveBattle = useCallback(() => {
    battleSocket.leaveBattle();
    dispatch(resetBattle());
    navigate('/arena');
  }, [dispatch, navigate]);

  return {
    battle,
    handleCodeChange,
    submitSolution,
    leaveBattle
  };
};