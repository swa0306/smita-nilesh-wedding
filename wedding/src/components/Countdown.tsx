"use client";
import { AnimatePresence, motion } from "motion/react";
import { weddingAt } from "@/data/wedding";
import { useCountdown } from "@/hooks/useCountdown";

export default function Countdown() {
  const t = useCountdown(weddingAt);
  const units = [["Days", t?.days], ["Hours", t?.hours], ["Minutes", t?.minutes], ["Seconds", t?.seconds]] as const;
  return (
    <section id="muhurat" className="count dark-black">
      <h2 className="english-title">THE CELEBRATION BEGINS IN</h2>
      <p>रविवार, २४ जानेवारी २०२७, दुपारी १२:२७ वाजता</p>
      {t?.done ? (
        <p className="count-done foil">दोन जीवांचा सुंदर प्रवास सुरू झाला!</p>
      ) : (
        <div className="panels" role="timer">
          {units.map(([label, value]) => {
            const text = value === undefined ? "--" : String(value).padStart(2, "0");
            return (
              <div className="panel" key={label}>
                <span className="num">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span key={text} initial={{ y: "70%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-70%", opacity: 0 }} transition={{ duration: 0.4 }}>{text}</motion.span>
                  </AnimatePresence>
                </span>
                <span className="unit" lang="en">{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
