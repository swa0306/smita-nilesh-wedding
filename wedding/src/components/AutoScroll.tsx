"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronsDown, Pause } from "lucide-react";

const SPEED = 55; // pixels प्रति सेकंद. हळू हवे असल्यास कमी करा.

export default function AutoScroll() {
  const [running, setRunning] = useState(false);
  const delay = useRef<ReturnType<typeof setTimeout>>(undefined);

  const stop = useCallback(() => { clearTimeout(delay.current); setRunning(false); }, []);

  useEffect(() => {
    const open = () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      delay.current = setTimeout(() => setRunning(true), 4500); // दार उघडून hero पाहायला वेळ
    };
    // पाहुण्याने स्वतः स्पर्श/scroll केल्यास लगेच थांबते
    const user = (e: Event) => { if (!(e.target as Element | null)?.closest?.(".auto")) stop(); };
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    window.addEventListener("invitation:open", open);
    events.forEach((n) => window.addEventListener(n, user, { passive: true }));
    return () => {
      clearTimeout(delay.current);
      window.removeEventListener("invitation:open", open);
      events.forEach((n) => window.removeEventListener(n, user));
    };
  }, [stop]);

  useEffect(() => {
    if (!running) return;
    let frame = 0, last = performance.now(), y = window.scrollY;
    const step = (now: number) => {
      y += (SPEED * Math.min(now - last, 100)) / 1000;
      last = now;
      window.scrollTo({ top: y, behavior: "instant" });
      if (y >= document.documentElement.scrollHeight - window.innerHeight) return setRunning(false);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [running]);

  return (
    <button type="button" className="fab auto" aria-pressed={running} aria-label={running ? "आपोआप scroll थांबवा" : "आपोआप scroll सुरू करा"}
      onClick={() => { clearTimeout(delay.current); setRunning((r) => !r); }}>
      {running ? <Pause size={18} /> : <ChevronsDown size={18} />}
    </button>
  );
}