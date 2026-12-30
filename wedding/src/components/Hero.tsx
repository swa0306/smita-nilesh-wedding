"use client";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useEffect, useState } from "react";
import { couple } from "@/data/wedding";
import { Divider, Mandala, Photo } from "./shared";

const ease = [0.22, 1, 0.36, 1] as const;
// प्रत्येक घटकाचा क्रम: custom = किती सेकंदांनी येईल
const rise: Variants = {
  hide: { opacity: 0, y: 48 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 1, ease } }),
};
const name: Variants = {
  hide: { opacity: 0, scale: 0.86, x: -40, filter: "blur(12px)" },
  show: (d: number) => ({ opacity: 1, scale: 1, x: 0, filter: "blur(0px)", transition: { delay: d, duration: 1.3, ease } }),
};
const photo: Variants = {
  hide: { opacity: 0, y: 120, scale: 0.82, rotate: 4 },
  show: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: { delay: 0.4, duration: 1.6, ease } },
};
const line: Variants = {
  hide: { scaleY: 0 },
  show: { scaleY: 1, transition: { delay: 0.3, duration: 1.4, ease } },
};

export default function Hero() {
  const [entered, setEntered] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 140]);

  // दार उघडल्यावर (किंवा Skip केल्यावर) animation सुरू
  useEffect(() => {
    const start = () => setEntered(true);
    window.addEventListener("intro:done", start);
    return () => window.removeEventListener("intro:done", start);
  }, []);

  return (
    <motion.section id="invitation" className="hero dark-burgundy" initial="hide" animate={entered ? "show" : "hide"}>
      <motion.div className="hero-mandala" style={{ y }}>
        <motion.div variants={{ hide: { opacity: 0, rotate: -90, scale: 0.6 }, show: { opacity: 1, rotate: 0, scale: 1, transition: { duration: 2.4, ease } } }}>
          <Mandala />
        </motion.div>
      </motion.div>
      <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
      <div className="hero-grid">
        <div className="hero-text">
          <motion.p className="shree" variants={rise} custom={0.1}>॥ श्री गजानन प्रसन्न ॥</motion.p>
          <motion.p className="hero-greet" variants={rise} custom={0.3}>सप्रेम नमस्कार!</motion.p>
          <motion.p variants={rise} custom={0.5}>वि. वि. श्री कृपेने आमची सुकन्या</motion.p>
          <h1>
            <motion.span className="hero-name" variants={name} custom={0.8}>{couple.bride}</motion.span>
            <motion.span className="and" variants={rise} custom={1.3}>आणि</motion.span>
            <motion.span className="hero-name" variants={name} custom={1.6}>{couple.groom}</motion.span>
          </h1>
          <motion.p className="hero-request" variants={rise} custom={2.1}>यांच्या शुभविवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहून वधू-वरांना आशीर्वाद द्यावेत, ही नम्र विनंती.</motion.p>
          <motion.div variants={rise} custom={2.4}><Divider /></motion.div>
          <motion.div className="save" variants={rise} custom={2.6}><span>SAVE THE DATE</span><strong>24 JANUARY 2027</strong></motion.div>
        </div>
        <motion.div className="hero-rule" variants={line} aria-hidden />
        <motion.div className="hero-photo" variants={photo}>
          <div className="arch"><Photo src="/images/couple-hero.jpg" alt="स्मिता आणि निलेश" priority position="50% 35%" /></div>
        </motion.div>
      </div>
    </motion.section>
  );
}