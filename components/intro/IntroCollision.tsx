"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { gsap } from "gsap";

interface Props { onComplete: () => void; }

const DISPLAY = `var(--font-syne, 'Space Grotesk', sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;

const BTN: React.CSSProperties = {
  background: "transparent",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "rgba(255,255,255,0.3)",
  fontFamily: MONO,
  fontSize: 8,
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  padding: "5px 12px",
  cursor: "pointer",
  transition: "border-color 0.2s, color 0.2s",
};

export function IntroCollision({ onComplete }: Props) {
  const wrapRef      = useRef<HTMLDivElement>(null);
  const sRef         = useRef<HTMLSpanElement>(null);
  const bRef         = useRef<HTMLSpanElement>(null);
  const shockRef     = useRef<HTMLDivElement>(null);
  const nameRef      = useRef<HTMLDivElement>(null);
  const warnenduRef  = useRef<HTMLSpanElement>(null);
  const anerjeeRef   = useRef<HTMLSpanElement>(null);
  const lineRef      = useRef<HTMLDivElement>(null);
  const progressRef  = useRef<HTMLDivElement>(null);
  const lineTextRef  = useRef<HTMLSpanElement>(null);
  const [replayAllowed, setReplayAllowed] = useState(false);

  const runTimeline = useCallback(() => {
    if (!wrapRef.current) return;
    setReplayAllowed(false);

    const ctx = gsap.context(() => {
      gsap.set(wrapRef.current,     { opacity: 1, x: 0 });
      gsap.set(sRef.current,        { xPercent: -50, yPercent: -50, x: "-120vw", opacity: 1, scale: 1 });
      gsap.set(bRef.current,        { xPercent: -50, yPercent: -50, x:  "120vw", opacity: 1, scale: 1 });
      gsap.set(shockRef.current,    { opacity: 0, scale: 0 });
      gsap.set(nameRef.current,     { opacity: 0 });
      gsap.set(warnenduRef.current, { x: "105%" });
      gsap.set(anerjeeRef.current,  { x: "105%" });
      gsap.set(lineRef.current,     { opacity: 0, scaleX: 0, transformOrigin: "left center" });
      gsap.set(progressRef.current, { width: "0%" });
      gsap.set(lineTextRef.current, { opacity: 0 });

      const tl = gsap.timeline();

      /* 0.3 – 0.95s : High-velocity approach */
      tl.to(sRef.current, { x: 0, duration: 0.65, ease: "power4.in" }, 0.3);
      tl.to(bRef.current, { x: 0, duration: 0.65, ease: "power4.in" }, 0.3);

      /* 0.95s : Center collision */
      // Monochrome glass-ring pulse
      tl.set(shockRef.current,  { opacity: 1, scale: 0 }, 0.95);
      tl.to(shockRef.current,   { scale: 4.5, opacity: 0, duration: 0.75, ease: "power2.out" }, 0.95);
      // Micro-shake (3-step)
      tl.to(wrapRef.current, { x:  4, duration: 0.028 }, 0.95);
      tl.to(wrapRef.current, { x: -4, duration: 0.028 }, 0.978);
      tl.to(wrapRef.current, { x:  2, duration: 0.028 }, 1.006);
      tl.to(wrapRef.current, { x:  0, duration: 0.05  }, 1.034);

      /* 0.95 – 1.5s : Asymmetric recoil + fade */
      tl.to(sRef.current, { y: "-6%", x: "-9%", opacity: 0, scale: 0.4, duration: 0.52, ease: "power3.out" }, 0.97);
      tl.to(bRef.current, { y:  "5%", x:  "7%", opacity: 0, scale: 0.4, duration: 0.52, ease: "power3.out" }, 1.0);

      /* 1.5s : Name block materialises */
      tl.to(nameRef.current, { opacity: 1, duration: 0.08 }, 1.5);

      /* 1.52 – 2.1s : clip-path reveal — WARNENDU slides out */
      tl.to(warnenduRef.current, { x: "0%", duration: 0.62, ease: "power3.out" }, 1.55);

      /* 1.72 – 2.3s : ANERJEE slides out (staggered) */
      tl.to(anerjeeRef.current, { x: "0%", duration: 0.62, ease: "power3.out" }, 1.73);

      /* 2.0s : Progress hairline */
      tl.to(lineRef.current,     { opacity: 1, scaleX: 1, duration: 0.42, ease: "power2.out" }, 2.0);
      tl.to(lineTextRef.current, { opacity: 1, duration: 0.3 }, 2.18);
      tl.to(progressRef.current, { width: "100%", duration: 0.72, ease: "linear" }, 2.1);

      /* 2.5s : allow replay */
      tl.call(() => setReplayAllowed(true), [], 2.5);

      /* 2.7 – 3.2s : fade to OS */
      tl.to(wrapRef.current, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, 2.7);
      tl.call(onComplete, [], 3.25);
    }, wrapRef);

    return ctx;
  }, [onComplete]);

  useEffect(() => {
    const ctx = runTimeline();
    return () => ctx?.revert();
  }, [runTimeline]);

  const skip = useCallback(() => {
    gsap.killTweensOf("*");
    gsap.to(wrapRef.current, { opacity: 0, duration: 0.3, ease: "power2.inOut", onComplete });
  }, [onComplete]);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "absolute", inset: 0,
        background: "#0A0A0D",
        overflow: "hidden",
        zIndex: 50,
      }}
    >
      {/* Monochrome glass-ring shockwave */}
      <div
        ref={shockRef}
        style={{
          position: "absolute",
          left: "50%", top: "50%",
          width: 90, height: 90,
          marginLeft: -45, marginTop: -45,
          border: "1.5px solid rgba(245,245,247,0.55)",
          borderRadius: "50%",
          pointerEvents: "none", zIndex: 7,
        }}
      />

      {/* ── Collision letter S ── */}
      <span
        ref={sRef}
        style={{
          position: "absolute", left: "48%", top: "52%",
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(10rem, 22vw, 30rem)",
          color: "#F5F5F7", lineHeight: 1,
          userSelect: "none", display: "block", zIndex: 6,
        }}
      >S</span>

      {/* ── Collision letter B ── */}
      <span
        ref={bRef}
        style={{
          position: "absolute", left: "52%", top: "52%",
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(10rem, 22vw, 30rem)",
          color: "#F5F5F7", lineHeight: 1,
          userSelect: "none", display: "block", zIndex: 6,
        }}
      >B</span>

      {/* ── Final name composition ── */}
      <div
        ref={nameRef}
        style={{
          position: "absolute", left: "50%", top: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 5, userSelect: "none",
          paddingLeft: "clamp(0.5rem, 2vw, 2.5rem)",
        }}
      >
        {/* Line 1: S + WARNENDU */}
        <div style={{ display: "flex", alignItems: "baseline", lineHeight: 0.88 }}>
          <span style={{
            fontFamily: DISPLAY, fontWeight: 800,
            fontSize: "clamp(2.6rem, 6vw, 8rem)",
            color: "#F5F5F7", letterSpacing: "-0.03em",
          }}>S</span>
          <div style={{ overflow: "hidden" }}>
            <span
              ref={warnenduRef}
              style={{
                display: "block",
                fontFamily: DISPLAY, fontWeight: 800,
                fontSize: "clamp(2.6rem, 6vw, 8rem)",
                color: "#F5F5F7", letterSpacing: "-0.03em",
              }}
            >WARNENDU</span>
          </div>
        </div>

        {/* Line 2: B + ANERJEE (indented right) */}
        <div
          style={{
            display: "flex", alignItems: "baseline", lineHeight: 0.88,
            paddingLeft: "clamp(0.4rem, 1.8vw, 2.2rem)",
          }}
        >
          <span style={{
            fontFamily: DISPLAY, fontWeight: 800,
            fontSize: "clamp(3rem, 7.5vw, 10rem)",
            color: "#3B82F6", letterSpacing: "-0.03em",
          }}>B</span>
          <div style={{ overflow: "hidden" }}>
            <span
              ref={anerjeeRef}
              style={{
                display: "block",
                fontFamily: DISPLAY, fontWeight: 800,
                fontSize: "clamp(3rem, 7.5vw, 10rem)",
                color: "#3B82F6", letterSpacing: "-0.03em",
              }}
            >ANERJEE</span>
          </div>
        </div>
      </div>

      {/* ── Progress hairline ── */}
      <div
        ref={lineRef}
        style={{
          position: "absolute",
          bottom: "clamp(2rem, 6vh, 4.5rem)",
          left: "clamp(1.5rem, 4vw, 4rem)",
          right: "clamp(1.5rem, 4vw, 4rem)",
          zIndex: 5,
        }}
      >
        <div style={{
          height: 1,
          background: "rgba(255,255,255,0.07)",
          marginBottom: 10,
          position: "relative",
          overflow: "hidden",
        }}>
          <div
            ref={progressRef}
            style={{
              position: "absolute", top: 0, left: 0,
              height: "100%", width: "0%",
              background: "#3B82F6",
              boxShadow: "0 0 8px rgba(59,130,246,0.6)",
            }}
          />
        </div>
        <span
          ref={lineTextRef}
          style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.22em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.28)",
          }}
        >
          INITIALIZING WORKSPACE...
        </span>
      </div>

      {/* Top-left label */}
      <div style={{
        position: "absolute",
        top: "clamp(14px, 2vw, 20px)",
        left: "clamp(14px, 2vw, 20px)",
        fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
        textTransform: "uppercase", color: "rgba(255,255,255,0.1)",
        zIndex: 10,
      }}>
        SB // WORKSPACE
      </div>

      {/* Controls row */}
      <div style={{
        position: "absolute",
        top: "clamp(10px, 1.5vw, 16px)",
        right: "clamp(14px, 2vw, 20px)",
        display: "flex", gap: 8, zIndex: 10,
      }}>
        {replayAllowed && (
          <button
            onClick={() => { const ctx = runTimeline(); void ctx; }}
            style={BTN}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.color = "rgba(59,130,246,0.7)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
          >
            Replay
          </button>
        )}
        <button
          onClick={skip}
          style={BTN}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; e.currentTarget.style.color = "rgba(59,130,246,0.7)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
        >
          Skip
        </button>
      </div>
    </div>
  );
}
