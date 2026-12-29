"use client";
import { motion } from "motion/react";
import { senders } from "@/data/wedding";
import { Divider } from "./shared";

export default function Senders() {
  return (
    <section className="senders paper">
      <h2>आपले स्नेहांकित प्रेषक</h2>
      <Divider />
      <ul>
        {senders.map((n, i) => (
          <motion.li key={n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.1, duration: 0.6 }}>{n}</motion.li>
        ))}
      </ul>
    </section>
  );
}
