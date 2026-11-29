"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const SPRING = { stiffness: 160, damping: 28 };

export function UVOverlay({ active }: { active: boolean }) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, SPRING);
  const sy = useSpring(my, SPRING);

  useEffect(() => {
    const half = typeof window !== "undefined";
    if (half) {
      mx.set(window.innerWidth / 2);
      my.set(window.innerHeight / 2);
    }

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  /* Update the radial gradient on every spring frame */
  useEffect(() => {
    const unsubX = sx.on("change", updateGradient);
    const unsubY = sy.on("change", updateGradient);
    return () => { unsubX(); unsubY(); };

    function updateGradient() {
      const el = overlayRef.current;
      if (!el) return;
      const x = sx.get();
      const y = sy.get();
      el.style.background = `radial-gradient(circle 240px at ${x}px ${y}px,
        transparent 0%,
        rgba(5,20,16,0.5) 52%,
        rgba(4,12,10,0.80) 78%,
        rgba(3,8,8,0.94) 100%
      )`;
    }
  }, [sx, sy]);

  return (
    <motion.div
      ref={overlayRef}
      aria-hidden="true"
      style={{
        position: "fixed", inset: 0,
        pointerEvents: "none",
        zIndex: 200,
        mixBlendMode: "multiply",
      }}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
    >
      {/* Scan-line texture */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `repeating-linear-gradient(
          0deg,
          transparent,
          transparent 2px,
          rgba(16,185,129,0.018) 2px,
          rgba(16,185,129,0.018) 4px
        )`,
        opacity: active ? 1 : 0,
        transition: "opacity 0.5s",
        pointerEvents: "none",
      }} />
    </motion.div>
  );
}
