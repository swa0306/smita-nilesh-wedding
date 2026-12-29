"use client";
import { useEffect, useState } from "react";

export function getRemaining(target: number, now: number) {
  const total = Math.max(0, target - now);
  const s = Math.floor(total / 1000);
  return { done: total === 0, days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, minutes: Math.floor(s / 60) % 60, seconds: s % 60 };
}

export function useCountdown(iso: string) {
  const [state, setState] = useState<ReturnType<typeof getRemaining> | null>(null);
  useEffect(() => {
    const tick = () => setState(getRemaining(Date.parse(iso), Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [iso]);
  return state;
}
