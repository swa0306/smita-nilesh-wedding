"use client";
import { useEffect, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";

/** तानपुऱ्यासारखा मंद सूर, ब्राउझरमध्येच तयार होतो. कोणतीही ऑडिओ फाईल लागत नाही. */
export default function MusicControl() {
  const [on, setOn] = useState(false);
  const audio = useRef<{ ctx: AudioContext; timer: ReturnType<typeof setInterval> } | null>(null);

  const stop = () => {
    if (!audio.current) return;
    clearInterval(audio.current.timer);
    void audio.current.ctx.close();
    audio.current = null;
  };
  useEffect(() => stop, []);

  const toggle = async () => {
    if (on) { stop(); setOn(false); return; }
    const ctx = new AudioContext();
    await ctx.resume();
    const out = ctx.createGain();
    out.gain.value = 0.35;
    out.connect(ctx.destination);
    const notes = [196, 261.63, 261.63, 130.81]; // प सा सा सा
    let i = 0;
    const pluck = () => {
      const f = notes[i++ % notes.length], t = ctx.currentTime;
      [1, 2, 3, 4, 5].forEach((h) => {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.value = f * h;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.16 / (h * h * 0.6 + 0.4), t + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 4);
        o.connect(g).connect(out);
        o.start(t);
        o.stop(t + 4.1);
      });
    };
    pluck();
    audio.current = { ctx, timer: setInterval(pluck, 1100) };
    setOn(true);
  };

  return (
    <button type="button" className="fab music" onClick={toggle} aria-pressed={on} aria-label={on ? "संगीत थांबवा" : "संगीत सुरू करा"}>
      {on ? <Pause size={18} /> : <Music size={18} />}
    </button>
  );
}
