"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "@/data/wedding";
import { Photo } from "./shared";

export default function WeddingGallery() {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const touch = useRef(0);
  const isOpen = index !== null;
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    box.current?.querySelector<HTMLElement>(".lb-close")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        const items = [...(box.current?.querySelectorAll("button") ?? [])];
        const next = (items.indexOf(document.activeElement as HTMLButtonElement) + (e.shiftKey ? -1 : 1) + items.length) % items.length;
        e.preventDefault();
        items[next]?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); opener.current?.focus(); };
  }, [isOpen, step]);

  return (
    <section id="photos" className="gallery dark-black">
      <header><p className="label">WEDDING MOMENTS</p><h2 className="foil">आठवणींचा सुंदर सोहळा</h2><p className="english">A COLLECTION OF BEAUTIFUL MOMENTS</p></header>
      <div className="mosaic">
        {[[0, 3, 4], [1, 2, 5]].map((column, c) => (
          <div className="col" key={c}>
            {column.map((i) => {
              const g = gallery[i];
              return (
                <motion.figure key={g.src} className={`m${i + 1}`} initial={{ opacity: 0, y: 70, rotate: i % 2 ? 4 : -4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
                  <button type="button" onClick={(e) => { opener.current = e.currentTarget; setIndex(i); }} aria-label={`${g.caption} – मोठे करून पाहा`}>
                    <Photo src={g.src} alt={g.caption} sizes="(max-width: 800px) 100vw, 55vw" position={i < 4 ? "50% 30%" : "center"} />
                  </button>
                  <figcaption>{g.caption}</figcaption>
                </motion.figure>
              );
            })}
          </div>
        ))}
      </div>
      <AnimatePresence>
        {index !== null && (
          <motion.div ref={box} className="lightbox" role="dialog" aria-modal="true" aria-label="छायाचित्र दर्शक"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={(e) => e.target === e.currentTarget && setIndex(null)}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }}>
            <motion.div key={index} className="lb-image" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}>
              <Image src={gallery[index].src} alt={gallery[index].caption} width={gallery[index].w} height={gallery[index].h} />
            </motion.div>
            <p>{gallery[index].caption}</p>
            <button type="button" className="lb-close" onClick={() => setIndex(null)} aria-label="बंद करा"><X /></button>
            <button type="button" className="lb-prev" onClick={() => step(-1)} aria-label="मागील"><ChevronLeft /></button>
            <button type="button" className="lb-next" onClick={() => step(1)} aria-label="पुढील"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
