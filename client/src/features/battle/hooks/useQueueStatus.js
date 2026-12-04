import { useCallback } from 'react';

export const useQueueStatus = () => {
  const formatQueueTime = useCallback((seconds = 0) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  }, []);

  const getQueueMessage = useCallback((status) => {
    switch (status) {
      case 'searching':
        return 'Searching for opponent...';
      case 'found':
        return 'Opponent found! Preparing battle...';
      case 'timeout':
        return 'No opponent found. Try again.';
      default:
        return 'Ready to join queue';
    }
  }, []);

  return { formatQueueTime, getQueueMessage };
};
