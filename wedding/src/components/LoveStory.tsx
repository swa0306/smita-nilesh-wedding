"use client";
import { motion } from "motion/react";
import { poem } from "@/data/wedding";
import { Divider } from "./shared";

export default function LoveStory() {
  return (
    <section className="story dark-emerald">
      <p className="label">OUR STORY</p>
      <h2 className="sr-only">आमची कहाणी</h2>
      {poem.map((stanza, i) => (
        <motion.p key={i} className="foil" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.8 }} transition={{ staggerChildren: 0.35 }}>
          {stanza.map((line) => (
            <motion.span key={line} variants={{ hide: { opacity: 0, y: 24, filter: "blur(8px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } }} transition={{ duration: 1.1 }}>{line}</motion.span>
          ))}
        </motion.p>
      ))}
      <Divider />
    </section>
  );
}
