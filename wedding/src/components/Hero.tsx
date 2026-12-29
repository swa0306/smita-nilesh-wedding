"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { couple } from "@/data/wedding";
import { Divider, Mandala, Photo, Reveal, Unveil } from "./shared";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, 140]);
  return (
    <section id="invitation" className="hero dark-burgundy">
      <motion.div className="hero-mandala" style={{ y }}><Mandala /></motion.div>
      <span className="corner tl" /><span className="corner tr" /><span className="corner bl" /><span className="corner br" />
      <div className="hero-grid">
        <div className="hero-text">
          <Reveal><p className="shree">॥ श्री गजानन प्रसन्न ॥</p><p className="hero-greet">सप्रेम नमस्कार!</p><p>वि. वि. श्री कृपेने आमची सुकन्या</p></Reveal>
          <h1>
            <Unveil className="foil" delay={0.2}>{couple.bride}</Unveil>
            <span className="and">आणि</span>
            <Unveil className="foil" delay={0.6}>{couple.groom}</Unveil>
          </h1>
          <Reveal delay={0.3}><p className="hero-request">यांच्या शुभविवाह सोहळ्यास आपण सहकुटुंब उपस्थित राहून वधू-वरांना आशीर्वाद द्यावेत, ही नम्र विनंती.</p></Reveal>
          <Divider />
          <Reveal delay={0.4} className="save"><span>SAVE THE DATE</span><strong>24 JANUARY 2027</strong></Reveal>
        </div>
        <div className="hero-rule" aria-hidden />
        <div className="hero-photo">
          <div className="arch"><Photo src="/images/couple-hero.jpg" alt="स्मिता आणि निलेश" priority position="50% 35%" /></div>
        </div>
      </div>
    </section>
  );
}
