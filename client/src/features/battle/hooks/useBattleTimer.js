// features/battle/hooks/useBattleTimer.js
import { useState, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { updateTimer, setBattleStatus } from '../store/battleSlice';

export const useBattleTimer = (initialTime = 1800) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) {
      if (timeLeft <= 0 && isRunning) {
        dispatch(setBattleStatus('ended'));
      }
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const newTime = prev - 1;
        dispatch(updateTimer(newTime));
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, dispatch]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback((newTime = initialTime) => {
    setTimeLeft(newTime);
    setIsRunning(false);
  }, [initialTime]);

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  return {
    timeLeft,
    isRunning,
    formattedTime: formatTime(timeLeft),
    start,
    pause,
    reset,
    isTimeUp: timeLeft <= 0
  };
};