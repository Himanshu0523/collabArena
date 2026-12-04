import { useRef, useCallback, useEffect } from 'react';

export const useCodeSync = (onCodeChange, delay = 300) => {
  const timerRef = useRef(null);
  const codeRef = useRef('');

  const handleCodeChange = useCallback((value, language) => {
    codeRef.current = value;
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onCodeChange(value, language);
      timerRef.current = null;
    }, delay);
  }, [onCodeChange, delay]);

  const forceSync = useCallback((code, language) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const value = code ?? codeRef.current;
    codeRef.current = value;
    onCodeChange(value, language);
  }, [onCodeChange]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  return { handleCodeChange, forceSync, currentCode: codeRef };
};
