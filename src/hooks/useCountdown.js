import { useEffect, useRef, useState } from "react";

/**
 * Deadline-based countdown (immune to setInterval drift / background throttling).
 * Returns `secondsLeft` (ceil), `ratio` (0..1 smooth for SVG ring), and `deadlineRef`.
 */
export function useCountdown({ active, durationSeconds, resetKey, onExpire }) {
  const [remainingMs, setRemainingMs] = useState(durationSeconds * 1000);
  const deadlineRef = useRef(0);
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    deadlineRef.current = Date.now() + durationSeconds * 1000;
    expiredRef.current = false;
    setRemainingMs(durationSeconds * 1000);
  }, [durationSeconds, resetKey]);

  useEffect(() => {
    if (!active) return;

    const tick = () => {
      const left = Math.max(0, deadlineRef.current - Date.now());
      setRemainingMs(left);
      if (left <= 0 && !expiredRef.current) {
        expiredRef.current = true;
        onExpireRef.current?.();
      }
    };

    tick();
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, [active, resetKey, durationSeconds]);

  const totalMs = Math.max(1, durationSeconds * 1000);
  return {
    secondsLeft: Math.ceil(remainingMs / 1000),
    ratio: Math.max(0, Math.min(1, remainingMs / totalMs)),
    remainingMs,
    deadlineRef,
  };
}
