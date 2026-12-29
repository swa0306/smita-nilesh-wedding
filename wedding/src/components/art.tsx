"use client";
import { motion } from "motion/react";

const draw = { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 2.2 } };
const P = ({ d, fill = "none" }: { d: string; fill?: string }) => <motion.path d={d} fill={fill} {...draw} />;
const toran = (n: number, x0: number, step: number, y: number) =>
  Array.from({ length: n }, (_, i) => <path key={i} d={`M${x0 + i * step} ${y} q9 14 0 30 q-9 -16 0 -30Z`} fill="#2f6b4f" stroke="none" />);

export function HaldiArt() {
  return (
    <svg viewBox="0 0 400 320" className="art" fill="none" stroke="currentColor" strokeWidth="2" role="img" aria-label="हळदी समारंभाचे चित्र">
      <P d="M20 24 Q200 70 380 24" />{toran(11, 45, 31, 40)}
      <P d="M60 250 H340 M80 250 l12 26 h216 l12 -26 M110 276 v20 M290 276 v20" />
      {[[140, 1], [260, 0.85]].map(([x, s]) => (
        <g key={x} transform={`translate(${x} 210) scale(${s})`}>
          <ellipse cy="-4" rx="54" ry="14" fill="#e8a812" stroke="none" />
          <P d="M-58 -4 C-54 56 54 56 58 -4 M-58 -4 C-30 14 30 14 58 -4 M-58 -4 C-30 -22 30 -22 58 -4 M-24 40 h48" />
          <path d="M-30 -6 Q0 -46 30 -6Z" fill="#f0b81e" stroke="none" />
        </g>
      ))}
      {[[70, 236], [204, 242], [330, 236]].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} fill="#e57c12" stroke="none">
          {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.63) * 9} cy={Math.sin(i * 0.63) * 9} r="6" />)}
          <circle r="7" fill="#f4a51c" />
        </g>
      ))}
    </svg>
  );
}

export function MandapArt() {
  return (
    <svg viewBox="0 0 400 320" className="art" fill="none" stroke="currentColor" strokeWidth="2" role="img" aria-label="महाराष्ट्रीय लग्न मंडपाचे चित्र">
      <P d="M40 300 H360 M60 300 v-12 h280 v12 M80 288 V110 M104 288 V110 M296 288 V110 M320 288 V110 M70 110 H330 V92 H70Z" />
      <P d="M90 92 Q130 80 150 60 Q180 56 200 24 Q220 56 250 60 Q270 80 310 92 M200 24 V10 M186 68 h28" />
      {toran(10, 98, 23, 111)}
      <P d="M148 288 h104 M160 288 v-14 h80 v14 M178 274 l-6 -24 h56 l-6 24" />
      <path d="M188 250 q12 -36 24 0 q-6 6 -12 6 q-6 0 -12 -6Z" fill="#e8801a" stroke="none" />
      <path d="M194 252 q6 -20 12 0Z" fill="#f8c53a" stroke="none" />
      {[48, 352].map((x) => (
        <g key={x}>
          <P d={`M${x} 300 V150`} />
          {[-44, -24, 24, 44].map((dx) => <path key={dx} d={`M${x} 160 q${dx / 2} -62 ${dx} -34 q${-dx / 3} 2 ${-dx} 34Z`} fill="#2f6b4f" stroke="none" />)}
        </g>
      ))}
    </svg>
  );
}

export function VenueArt() {
  return (
    <svg viewBox="0 0 400 300" className="art" fill="none" stroke="currentColor" strokeWidth="2" role="img" aria-label="वाड्याच्या दारासारखे स्थळाचे चित्र">
      <P d="M20 276 H380 M50 276 V104 H350 V276 M36 104 L200 34 L364 104Z M190 34 V14 h30 l-8 8 8 8 h-20" />
      <P d="M148 276 V188 C148 160 172 164 178 150 C186 136 196 142 200 130 C204 142 214 136 222 150 C228 164 252 160 252 188 V276 M200 160 V276" />
      <P d="M136 276 V176 C140 130 260 130 264 176 V276 M136 276 h128" />
      {[76, 290].map((x) => <P key={x} d={`M${x} 190 v-34 q17 -24 34 0 v34Z M${x + 17} 144 v46 M${x} 172 h34 M${x} 226 h34 v30 h-34Z`} />)}
      <P d="M60 120 H340" />{toran(5, 172, 14, 120)}
      {[186, 214].map((x) => <circle key={x} cx={x} cy="220" r="4" />)}
    </svg>
  );
}
