import { useState, useRef, useCallback, useEffect } from 'react';

export function useCountdown(durationSeconds: number, onExpire: () => void) {
  const [remaining, setRemaining] = useState(durationSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const targetAtRef = useRef<number>(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  const clearTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = useCallback(() => {
    setRemaining(r => {
      targetAtRef.current = Date.now() + r * 1000;
      return r;
    });
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => {
    clearTimer();
    setIsRunning(false);
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setIsRunning(false);
    setRemaining(durationSeconds);
  }, [durationSeconds]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        const r = Math.max(0, Math.round((targetAtRef.current - Date.now()) / 1000));
        setRemaining(r);
        if (r === 0) {
          clearTimer();
          setIsRunning(false);
          onExpireRef.current();
        }
      }, 250);
    } else {
      clearTimer();
    }
    return clearTimer;
  }, [isRunning]);

  useEffect(() => {
    clearTimer();
    setIsRunning(false);
    setRemaining(durationSeconds);
  }, [durationSeconds]);

  return { remaining, isRunning, start, pause, reset };
}
