import { useRef, useCallback, useEffect } from 'react';

export const useCodeSync = (onCodeChange, delay = 300) => {
  const timeoutRef = useRef(null);
  const codeRef = useRef('');
  const callbackRef = useRef(onCodeChange);

  useEffect(() => {
    callbackRef.current = onCodeChange;
  }, [onCodeChange]);

  useEffect(() => () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, []);

  const handleCodeChange = useCallback((value, language) => {
    codeRef.current = value;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      callbackRef.current(value, language);
      timeoutRef.current = null;
    }, delay);
  }, [delay]);

  const forceSync = useCallback((code, language) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    const nextCode = code ?? codeRef.current;
    codeRef.current = nextCode;
    callbackRef.current(nextCode, language);
  }, []);

  return {
    handleCodeChange,
    forceSync,
    currentCode: codeRef
  };
};
