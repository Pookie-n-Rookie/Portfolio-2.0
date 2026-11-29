"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const SPRING_FAST = { stiffness: 460, damping: 36, mass: 0.3 };
const SPRING_SLOW = { stiffness: 180, damping: 28, mass: 0.7 };

export function CustomCursor() {
  const dotX   = useMotionValue(-100);
  const dotY   = useMotionValue(-100);
  const ringX  = useSpring(dotX, SPRING_SLOW);
  const ringY  = useSpring(dotY, SPRING_SLOW);
  const sDotX  = useSpring(dotX, SPRING_FAST);
  const sDotY  = useSpring(dotY, SPRING_FAST);

  const isHover = useRef(false);
  const dotEl   = useRef<HTMLDivElement>(null);
  const ringEl  = useRef<HTMLDivElement>(null);

  const setHover = useCallback((on: boolean) => {
    if (isHover.current === on) return;
    isHover.current = on;
    if (dotEl.current)  dotEl.current.setAttribute("data-hover", String(on));
    if (ringEl.current) ringEl.current.setAttribute("data-hover", String(on));
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el) return setHover(false);
      const isInteractive =
        el.closest("button, a, [role='button'], [data-evidence-card]") !== null;
      setHover(isInteractive);
    };
    const onLeave = () => { dotX.set(-100); dotY.set(-100); };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [dotX, dotY, setHover]);

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 9999 }}
    >
      {/* Outer ring — slow follow, corner brackets */}
      <motion.div
        ref={ringEl}
        data-hover="false"
        style={{ x: ringX, y: ringY }}
      >
        <div style={{
          position: "absolute",
          width: 32, height: 32,
          marginLeft: -16, marginTop: -16,
        }}>
          {(["tl","tr","bl","br"] as const).map(c => <Bracket key={c} pos={c} />)}
        </div>
      </motion.div>

      {/* Center dot — fast follow */}
      <motion.div
        ref={dotEl}
        data-hover="false"
        style={{ x: sDotX, y: sDotY }}
      >
        <div style={{
          position: "absolute",
          width: 4, height: 4,
          marginLeft: -2, marginTop: -2,
          borderRadius: "50%",
          background: "#FF2A54",
          boxShadow: "0 0 5px rgba(255,42,84,0.9)",
          transition: "transform 0.15s, width 0.15s, height 0.15s",
        }} />
      </motion.div>
    </div>
  );
}

function Bracket({ pos }: { pos: "tl" | "tr" | "bl" | "br" }) {
  const isTop  = pos[0] === "t";
  const isLeft = pos[1] === "l";
  const L = 7;
  const T = 1;
  return (
    <div style={{
      position: "absolute",
      ...(isTop  ? { top: 0 }    : { bottom: 0 }),
      ...(isLeft ? { left: 0 }   : { right: 0 }),
      width: L, height: L,
      borderTopWidth:    isTop  ? T : 0,
      borderBottomWidth: isTop  ? 0 : T,
      borderLeftWidth:   isLeft ? T : 0,
      borderRightWidth:  isLeft ? 0 : T,
      borderStyle: "solid",
      borderColor: "rgba(255,42,84,0.75)",
    }} />
  );
}
