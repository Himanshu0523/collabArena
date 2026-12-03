// features/battle/hooks/useQueueStatus.js
import { useState, useEffect } from 'react';

export const useQueueStatus = (queueTime) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const formatQueueTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins > 0) {
      return `${mins}m ${secs}s`;
    }
    return `${secs}s`;
  };

  const getQueueMessage = (status, time) => {
    switch (status) {
      case 'searching':
        return `Searching for opponent${dots}`;
      case 'found':
        return 'Opponent found! Preparing battle...';
      case 'timeout':
        return 'No opponent found. Try again.';
      default:
        return 'Ready to join queue';
    }
  };

  return {
    dots,
    formatQueueTime,
    getQueueMessage
  };
};