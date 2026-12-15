"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const LINKS = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "timeline", label: "Timeline" },
  { id: "proof", label: "Proof" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const ready = useSyncExternalStore(
    (cb) => {
      window.addEventListener("intro-done", cb);
      return () => window.removeEventListener("intro-done", cb);
    },
    () => document.documentElement.dataset.intro === "done",
    () => false,
  );
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  // scroll-spy
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    const top = document.getElementById("top");
    if (top) io.observe(top);
    return () => io.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={ready ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-bg via-bg/80 to-transparent"
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-12">
        <a href="#top" className="font-display text-2xl leading-none tracking-wide">
          <span className="text-accent">S</span>B
        </a>
        <nav className="flex items-center gap-1 rounded-full border border-line bg-bg/70 p-1 backdrop-blur-md">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors md:px-4 md:text-xs ${
                active === l.id ? "bg-accent text-bg" : "text-muted hover:text-fg"
              } ${l.id === "proof" ? "hidden sm:block" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-accent" />
    </motion.header>
  );
}
