"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Letters, Mandala } from "./shared";

export default function RoyalIntro() {
  const [stage, setStage] = useState<"cover" | "opening" | "gone">("cover");
  const [invited, setInvited] = useState(false); // "आमंत्रण उघडा" दाबले का
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = stage === "gone" ? "" : "hidden";
    document.getElementById("site")?.toggleAttribute("inert", stage !== "gone");
    return () => { document.body.style.overflow = ""; };
  }, [stage]);

  // मुख्य पान दिसताच auto scroll सुरू
  useEffect(() => {
    if (stage !== "gone") return;
    window.dispatchEvent(new Event("intro:done")); // hero animation
    if (invited) window.dispatchEvent(new Event("invitation:entered")); // auto scroll
  }, [stage, invited]);

  const open = () => {
    setInvited(true);
    window.scrollTo(0, 0);
    window.dispatchEvent(new Event("invitation:open")); // संगीत (click मधूनच सुरू करावे लागते)
    if (reduce) return setStage("gone");
    setStage("opening");
    setTimeout(() => setStage("gone"), 1700);
  };
  const at = (d: number) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: d, duration: 0.8 } });
  const opening = stage === "opening";

  return (
    <AnimatePresence>
      {stage !== "gone" && (
        <motion.div className="intro" exit={{ opacity: 0 }} role="dialog" aria-modal="true" aria-label="विवाह निमंत्रण">
          {(["left", "right"] as const).map((side) => (
            <motion.div key={side} className={`door door-${side}`} aria-hidden
              animate={{ rotateY: opening ? (side === "left" ? -105 : 105) : 0 }}
              transition={{ duration: 1.35, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}>
              <i /><i /><i /><b />
            </motion.div>
          ))}
          <motion.div className="intro-black" aria-hidden initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.9 }} />
          <motion.div className="intro-body" animate={{ opacity: opening ? 0 : 1, scale: opening ? 1.06 : 1 }} transition={{ duration: 0.4 }}>
            <motion.div className="intro-mandala" initial={{ rotate: -30 }} animate={{ rotate: 0 }} transition={{ duration: 3.5 }}>
              <Mandala />
            </motion.div>
            <div className="intro-card">
              <motion.svg className="intro-frame" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden>
                <motion.path d="M2 30 C2 16 16 20 20 12 C28 2 42 8 50 1 C58 8 72 2 80 12 C84 20 98 16 98 30 V158 H2 Z"
                  fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 2.2, duration: 2 }} />
              </motion.svg>
              <motion.div className="ganpati-ring" {...at(1.2)}>
                <Image src="/images/ganpati-bappa.png" alt="श्री गणपती बाप्पा" width={320} height={320} priority />
              </motion.div>
              <motion.p className="shree" {...at(1.6)}>॥ श्री गजानन प्रसन्न ॥</motion.p>
              <motion.p className="intro-invite" {...at(1.9)}>सस्नेह निमंत्रण</motion.p>
              <p className="english" lang="en"><Letters text="Auspicious Beginnings. Eternal Togetherness." delay={2.1} /></p>
              <h2 className="intro-names">
                <motion.span className="foil" {...at(2.6)}>चि. सौ. कां. स्मिता</motion.span>
                <motion.em {...at(2.8)}>×</motion.em>
                <motion.span className="foil" {...at(3)}>चि. निलेश</motion.span>
              </h2>
              <motion.p className="intro-date" {...at(3.3)}>२४ जानेवारी २०२७</motion.p>
              <motion.button type="button" className="btn btn-gold" onClick={open} {...at(3.6)}>आमंत्रण उघडा</motion.button>
            </div>
          </motion.div>
          {!opening && <button type="button" className="skip" onClick={() => setStage("gone")}>Skip Intro</button>}
        </motion.div>
      )}
    </AnimatePresence>
  );
}