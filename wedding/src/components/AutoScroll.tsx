"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronsDown, Pause } from "lucide-react";

const SPEED = 55; // pixels प्रति सेकंद. हळू हवे असल्यास कमी करा.
const START_AFTER = 3000; // ms: पहिल्या पानाचे animation दिसण्यासाठी थांबा

export default function AutoScroll() {
  const [running, setRunning] = useState(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const stop = useCallback(() => { clearTimeout(wait.current); setRunning(false); }, []);

  useEffect(() => {
    const start = () => { wait.current = setTimeout(() => setRunning(true), START_AFTER); };
    // पाहुण्याने स्वतः स्पर्श/scroll केल्यास थांबते
    const user = (e: Event) => { if (!(e.target as Element | null)?.closest?.(".auto, .music")) stop(); };
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    window.addEventListener("invitation:entered", start);
    events.forEach((n) => window.addEventListener(n, user, { passive: true }));
    return () => {
      clearTimeout(wait.current);
      window.removeEventListener("invitation:entered", start);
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
      onClick={() => { clearTimeout(wait.current); setRunning((r) => !r); }}>
      {running ? <Pause size={18} /> : <ChevronsDown size={18} />}
    </button>
  );
}