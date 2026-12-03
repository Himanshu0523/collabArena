// features/battle/websocket/handlers.js
import { store } from '@/app/store';
import { 
  updateOpponentCode,
  setBattleStatus,
  updateTimer,
  addChatMessage,
  setSubmissionResult,
  setOpponentProgress
} from '../store/battleSlice';

export const createBattleHandlers = (socket) => {
  return {
    onOpponentCodeUpdate: (data) => {
      store.dispatch(updateOpponentCode({
        code: data.code,
        language: data.language
      }));
      store.dispatch(setOpponentProgress(data.progress));
    },

    onBattleStatusChange: (status) => {
      store.dispatch(setBattleStatus(status));
    },

    onTimerUpdate: (timeRemaining) => {
      store.dispatch(updateTimer(timeRemaining));
    },

    onChatMessage: (message) => {
      store.dispatch(addChatMessage(message));
    },

    onSubmissionResult: (result) => {
      store.dispatch(setSubmissionResult(result));
    },

    onBattleEnded: (results) => {
      store.dispatch(setBattleStatus('ended'));
      store.dispatch(setSubmissionResult(results));
    },

    onError: (error) => {
      console.error('Battle handler error:', error);
    }
  };
};