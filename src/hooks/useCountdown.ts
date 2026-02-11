import { useState, useEffect } from 'react';

export function useCountdown(targetTime: number) {
  const [remaining, setRemaining] = useState(targetTime - Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(targetTime - Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, [targetTime]);

  const totalSeconds = Math.max(0, Math.floor(remaining / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const expired = remaining <= 0;

  return { minutes, seconds, expired, remaining };
}
