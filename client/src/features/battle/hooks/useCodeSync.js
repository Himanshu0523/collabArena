// features/battle/hooks/useCodeSync.js
import { useRef, useCallback } from 'react';
import { debounce } from '@/shared/utils/debounce';

export const useCodeSync = (onCodeChange, delay = 300) => {
  const lastSyncRef = useRef(Date.now());
  const codeRef = useRef('');

  // Debounced code sync
  const debouncedSync = useCallback(
    debounce((code, language) => {
      const now = Date.now();
      // Only sync if enough time has passed
      if (now - lastSyncRef.current >= delay) {
        onCodeChange(code, language);
        lastSyncRef.current = now;
        codeRef.current = code;
      }
    }, delay),
    [onCodeChange, delay]
  );

  const handleCodeChange = useCallback((value, language) => {
    codeRef.current = value;
    debouncedSync(value, language);
  }, [debouncedSync]);

  const forceSync = useCallback((code, language) => {
    onCodeChange(code || codeRef.current, language);
    lastSyncRef.current = Date.now();
  }, [onCodeChange]);

  return {
    handleCodeChange,
    forceSync,
    currentCode: codeRef
  };
};