"use client";
import { AnimatePresence, motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUp, Menu, X } from "lucide-react";
import { sections } from "@/data/wedding";

const baseTitle = "स्मिता × निलेश | शुभविवाह २४ जानेवारी २०२७";

export default function Navigation() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("invitation");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => {
      setSolid(window.scrollY > 40);
      const line = window.innerHeight * 0.4;
      const current = [...sections].reverse().find((s) => (document.getElementById(s.id)?.getBoundingClientRect().top ?? Infinity) <= line);
      setActive(current?.id ?? "invitation");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const s = sections.find((x) => x.id === active);
    document.title = active === "invitation" || !s ? baseTitle : `${s.label} | स्मिता × निलेश`;
  }, [active]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [open]);

  const links = sections.map((s, i) => (
    <motion.a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}
      onClick={() => { document.body.style.overflow = ""; setOpen(false); }}
      initial={open ? { opacity: 0, x: -30 } : false} animate={{ opacity: 1, x: 0 }} transition={{ delay: open ? i * 0.07 : 0 }}>
      {s.label}
    </motion.a>
  ));

  return (
    <>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <header className={`nav ${solid ? "solid" : ""}`}>
        <a href="#invitation" className="brand">SMITA × NILESH</a>
        <nav className="nav-links" aria-label="मुख्य">{links}</nav>
        <button type="button" className="menu-btn" onClick={() => setOpen(true)} aria-label="मेनू उघडा" aria-expanded={open}><Menu /></button>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="menu" initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }} transition={{ duration: 0.5 }}>
            <button type="button" className="menu-btn close" onClick={() => setOpen(false)} aria-label="मेनू बंद करा" autoFocus><X /></button>
            <nav aria-label="मोबाईल">{links}</nav>
          </motion.div>
        )}
      </AnimatePresence>
      {solid && <a href="#invitation" className="fab top" aria-label="वर जा"><ArrowUp size={18} /></a>}
    </>
  );
}
