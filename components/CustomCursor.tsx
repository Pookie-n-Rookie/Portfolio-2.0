"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, type MotionValue } from "framer-motion";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

type Mode = "idle" | "link" | "text";

/** A comet tail: each dot chases the pointer a little more lazily than the last. */
function Trail({ x, y, i }: { x: MotionValue<number>; y: MotionValue<number>; i: number }) {
  const sx = useSpring(x, { stiffness: 320 - i * 48, damping: 30 });
  const sy = useSpring(y, { stiffness: 320 - i * 48, damping: 30 });
  const size = 5 - i * 0.7;
  return (
    <motion.span
      aria-hidden
      className="fixed left-0 top-0 z-[99] rounded-full bg-accent pointer-events-none"
      style={{ x: sx, y: sy, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2, opacity: 0.5 - i * 0.09 }}
    />
  );
}

export function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [mode, setMode] = useState<Mode>("idle");
  const [label, setLabel] = useState("");
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const html = document.documentElement;
    html.classList.add("has-cursor");

    let last = { x: -100, y: -100 };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = { x: e.clientX, y: e.clientY };
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const classify = (t: Element | null) => {
      if (!t?.closest) return;
      if (t.closest("input, textarea, select")) return setMode("text");
      const el = t.closest("a, button, summary, [data-cursor]");
      if (!el) {
        setMode("idle");
        setLabel("");
        return;
      }
      setMode("link");
      const custom = el.getAttribute("data-cursor");
      setLabel(custom ?? (el.tagName === "A" && el.getAttribute("target") === "_blank" ? "Open" : ""));
    };
    const over = (e: PointerEvent) => classify(e.target as Element | null);
    // Content moves under a still pointer when you scroll: re-check what's there.
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => classify(document.elementFromPoint(last.x, last.y)));
    };
    const dn = () => setDown(true);
    const up = () => setDown(false);
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    html.addEventListener("mouseleave", leave);
    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      html.removeEventListener("mouseleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const hidden = !visible || mode === "text";
  const big = mode === "link";

  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <Trail key={i} x={x} y={y} i={i} />
      ))}

      {/* ring / pill */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] grid place-items-center rounded-full"
        style={{ x: rx, y: ry }}
      >
        <motion.div
          className="grid place-items-center rounded-full border border-accent font-mono text-[10px] font-semibold uppercase tracking-wider text-accent"
          animate={{
            width: big ? (label ? 84 : 56) : 34,
            height: big ? (label ? 84 : 56) : 34,
            marginLeft: big ? (label ? -42 : -28) : -17,
            marginTop: big ? (label ? -42 : -28) : -17,
            scale: down ? 0.82 : 1,
            opacity: hidden ? 0 : 1,
            backgroundColor: big && label ? "rgba(11,11,12,1)" : big ? "rgba(43,220,130,0.18)" : "rgba(43,220,130,0)",
          }}
          transition={{ type: "spring", stiffness: 350, damping: 26 }}
        >
          {label}
        </motion.div>
      </motion.div>

      {/* precise dot */}
      <motion.span
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] size-1.5 rounded-full bg-accent"
        style={{ x, y, marginLeft: -3, marginTop: -3, opacity: hidden || (big && label) ? 0 : 1 }}
      />
    </>
  );
}
