"use client";
import { useEffect, useRef, useState } from "react";
import { Music, Pause } from "lucide-react";

/** निमंत्रणाची धून: public/audio/invitation-tune.mp3 बदलून दुसरे गाणे लावता येईल. */
export default function MusicControl() {
  const audio = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el) return;
    el.volume = 0.7;
    if (el.error) setMissing(true); // पान तयार होण्यापूर्वीच load फसले असल्यास
    // "आमंत्रण उघडा" दाबल्यावर सुरू (त्या click मधूनच, म्हणून ब्राउझर परवानगी देतो)
    const start = () => { el.play().catch(() => setOn(false)); };
    let resume = false;
    const visibility = () => {
      if (document.hidden) { resume = !el.paused; el.pause(); }
      else if (resume) start();
    };
    window.addEventListener("invitation:open", start);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      window.removeEventListener("invitation:open", start);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => setOn(false));
    else el.pause();
  };

  return (
    <>
      <audio ref={audio} src="/audio/invitation-tune.mp3" loop preload="auto" onPlay={() => setOn(true)} onPause={() => setOn(false)} onError={() => setMissing(true)} />
      {missing && <p role="alert" className="music-error">गाणे सापडले नाही: public/audio/invitation-tune.mp3</p>}
      <button type="button" className="fab music" onClick={toggle} aria-pressed={on} aria-label={on ? "संगीत थांबवा" : "संगीत सुरू करा"}>
        {on ? <Pause size={18} /> : <Music size={18} />}
      </button>
    </>
  );
}