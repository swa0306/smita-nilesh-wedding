"use client";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { Share2 } from "lucide-react";
import { shareMessage } from "@/data/wedding";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.9, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** देवनागरी जोडाक्षरे अखंड राहावीत म्हणून ओळ डावीकडून उलगडते. */
export function Unveil({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.span className={`unveil ${className ?? ""}`} initial="hide" whileInView="show" viewport={{ once: true }}>
      <motion.span variants={{ hide: { clipPath: "inset(-20% 100% -20% 0)" }, show: { clipPath: "inset(-20% 0% -20% 0)" } }}
        transition={{ duration: 1.3, delay, ease }}>{children}</motion.span>
    </motion.span>
  );
}

export function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span aria-label={text} role="text">
      {text.split(" ").map((word, w, all) => {
        const before = all.slice(0, w).join(" ").length;
        return (
          <span key={w} aria-hidden>
            <span className="inline-block">
              {[...word].map((c, i) => (
                <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: delay + (before + i) * 0.025 }}>{c}</motion.span>
              ))}
            </span>{" "}
          </span>
        );
      })}
    </span>
  );
}

/** प्रवेश: पडदा वर सरकतो. स्क्रोल: हलका parallax. फोटो नसेल तर स्पष्ट placeholder. */
export function Photo({ src, alt, sizes = "(max-width: 800px) 100vw, 50vw", priority, position = "center" }:
  { src: string; alt: string; sizes?: string; priority?: boolean; position?: string }) {
  const [missing, setMissing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // क्लिप केलेला घटक observer ला दिसत नाही, म्हणून बाहेरील चौकट पाहतो.
  const seen = useInView(ref, { once: true, amount: 0.05 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  return (
    <div ref={ref} className="photo">
      {missing ? (
        <div className="photo-missing">छायाचित्र लवकरच<small>{src}</small></div>
      ) : (
        <motion.div className="photo-clip" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={seen ? { clipPath: "inset(0% 0 0 0)" } : undefined}
          transition={{ duration: 1.4, ease }}>
          <motion.div className="photo-inner" style={{ y: reduce ? 0 : y }}>
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: "cover", objectPosition: position }}
              onError={() => setMissing(true)} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export function Mandala({ className }: { className?: string }) {
  const petals = Array.from({ length: 24 }, (_, i) => i * 15);
  const draw = { initial: { pathLength: 0, opacity: 0 }, whileInView: { pathLength: 1, opacity: 1 }, viewport: { once: true }, transition: { duration: 2.4, ease: "easeInOut" as const } };
  return (
    <svg className={`mandala ${className ?? ""}`} viewBox="-200 -200 400 400" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden>
      {[60, 108, 172, 196].map((r) => <motion.circle key={r} r={r} {...draw} />)}
      {petals.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <motion.path d="M0 -108 C22 -130 16 -156 0 -172 C-16 -156 -22 -130 0 -108Z" {...draw} />
          <motion.path d="M0 -60 C14 -76 10 -94 0 -108 C-10 -94 -14 -76 0 -60Z" {...draw} />
          <circle cy="-184" r="3" />
        </g>
      ))}
    </svg>
  );
}

export function Divider() {
  return (
    <motion.svg className="divider" viewBox="0 0 300 24" fill="none" stroke="currentColor" aria-hidden initial="h" whileInView="s" viewport={{ once: true }}>
      {["M150 12 H8", "M150 12 H292", "M150 2 L162 12 L150 22 L138 12Z", "M122 12 l8 -6 8 6 -8 6Z", "M162 12 l8 -6 8 6 -8 6Z"].map((d) => (
        <motion.path key={d} d={d} variants={{ h: { pathLength: 0 }, s: { pathLength: 1 } }} transition={{ duration: 1.6 }} />
      ))}
    </motion.svg>
  );
}

export function ShareButton({ className = "btn" }: { className?: string }) {
  const [note, setNote] = useState("");
  const share = async () => {
    const url = window.location.href.split("#")[0];
    const full = `${shareMessage}\n\n${url}`;
    try {
      if (navigator.share) return await navigator.share({ title: "स्मिता × निलेश शुभविवाह", text: full });
      await navigator.clipboard.writeText(full);
      setNote("निमंत्रण कॉपी झाले!");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      window.prompt("हे निमंत्रण कॉपी करा:", full);
    }
    setTimeout(() => setNote(""), 3000);
  };
  return (
    <span className="share">
      <button type="button" className={className} onClick={share}><Share2 size={18} /> Share Invitation</button>
      <span role="status" className="share-note">{note}</span>
    </span>
  );
}
