"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

interface IntroPageProps {
  onComplete: () => void;
}

const ANTON = "var(--font-anton, 'Anton', sans-serif)";
const MONO  = "var(--font-mono, 'JetBrains Mono', monospace)";

const NAME_SIZE = "clamp(48px, 8.5vw, 118px)";
const COLL_SIZE = "clamp(100px, 20vw, 260px)";

export function IntroPage({ onComplete }: IntroPageProps) {
  const wrapperRef    = useRef<HTMLDivElement>(null);
  const collisionRef  = useRef<HTMLDivElement>(null);
  const sRef          = useRef<HTMLDivElement>(null);
  const bRef          = useRef<HTMLDivElement>(null);
  const flashRef      = useRef<HTMLDivElement>(null);
  const peripheralRef = useRef<HTMLDivElement>(null);
  const nameLayerRef  = useRef<HTMLDivElement>(null);
  const warnenduRef   = useRef<HTMLDivElement>(null);
  const anerjeeRef    = useRef<HTMLDivElement>(null);
  const rowSRef       = useRef<HTMLDivElement>(null);
  const rowBRef       = useRef<HTMLDivElement>(null);
  const tlRef         = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tlRef.current = tl;

      // ── Initial state ─────────────────────────────────────────────
      gsap.set(sRef.current,         { x: "-55vw" });
      gsap.set(bRef.current,         { x: "55vw" });
      gsap.set(flashRef.current,     { opacity: 0, scale: 0 });
      gsap.set(nameLayerRef.current, { opacity: 0, rotate: -6 });
      gsap.set(warnenduRef.current,  { clipPath: "inset(0 100% 0 0)" });
      gsap.set(anerjeeRef.current,   { clipPath: "inset(0 100% 0 0)" });

      // ── Phase 1: High-velocity approach (0 – 0.6s) ───────────────
      tl.to([sRef.current, bRef.current], {
        x: 0,
        duration: 0.6,
        ease: "power4.in",
      });

      tl.addLabel("collision"); // at 0.6s

      // ── Phase 2: Center collision + micro-impact (0.6 – 0.68s) ───
      tl.to(wrapperRef.current, {
        keyframes: { x: [0, 3, -3, 2, -1, 0], duration: 0.08 },
      }, "collision");

      // Hairline ring pulse
      tl.to(flashRef.current, {
        opacity: 1, scale: 1,
        duration: 0.04, ease: "none",
      }, "collision");
      tl.to(flashRef.current, {
        opacity: 0, scale: 2.8,
        duration: 0.32, ease: "power2.in",
      }, "collision+=0.04");

      // Peripheral tags dissolve
      tl.to(peripheralRef.current, {
        opacity: 0,
        duration: 0.4, ease: "power2.inOut",
      }, "collision");

      // ── Phase 3: Tilted asymmetric recoil (0.68 – 1.25s) ─────────
      tl.to(sRef.current, {
        y: -30, x: "-14%", rotate: -6, scale: 0.94,
        duration: 0.57, ease: "power3.out",
      }, "collision+=0.08");
      tl.to(bRef.current, {
        y: 30, x: "10%", rotate: -6, scale: 1.06,
        duration: 0.57, ease: "power3.out",
      }, "<");

      // Cross-dissolve: collision → name layer
      tl.to(collisionRef.current, {
        opacity: 0,
        duration: 0.35, ease: "power2.inOut",
      }, "collision+=0.42");
      tl.to(nameLayerRef.current, {
        opacity: 1,
        duration: 0.28, ease: "power2.inOut",
      }, "<");

      tl.addLabel("names", "collision+=0.65"); // at ~1.25s

      // ── Phase 4: Tilted name completion (1.25 – 2.0s) ────────────
      tl.to(warnenduRef.current, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.55, ease: "power3.inOut",
      }, "names");
      tl.to(anerjeeRef.current, {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.55, ease: "power3.inOut",
      }, "names+=0.08");

      // Lockup settles: -6deg → -2deg with subtle breath
      tl.to(nameLayerRef.current, {
        rotate: -2, scale: 1.015,
        duration: 0.82, ease: "power2.inOut",
      }, "names+=0.1");

      tl.addLabel("exit", "names+=1.35"); // at ~2.6s (0.4s hold after settle)

      // ── Phase 5: Optical aperture exit (2.6 – 3.3s) ─────────────
      tl.to(rowSRef.current, {
        y: "-62vh",
        duration: 0.72, ease: "power4.inOut",
      }, "exit");
      tl.to(rowBRef.current, {
        y: "62vh",
        duration: 0.72, ease: "power4.inOut",
        onComplete,
      }, "exit");

    }, wrapperRef);

    return () => ctx.revert();
  }, [onComplete]);

  const handleSkip = () => {
    tlRef.current?.kill();
    gsap.to(wrapperRef.current, { opacity: 0, duration: 0.35, onComplete });
  };

  return (
    <div
      ref={wrapperRef}
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "#050505", overflow: "hidden",
      }}
    >
      {/* Peripheral metadata tags */}
      <div ref={peripheralRef} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <span style={tagStyle("12%", "5%", undefined, undefined)}>AI SYSTEMS ENGINEER</span>
        <span style={tagStyle("12%", undefined, undefined, "5%")}>B.E. IT · JU '27</span>
        <span style={tagStyle(undefined, "5%", "13%", undefined)}>EX-SWE INTERN · PAYPAL</span>
      </div>

      {/* Flash ring at viewport center */}
      <div
        ref={flashRef}
        style={{
          position: "absolute",
          left: "50%", top: "50%",
          width: 64, height: 64,
          marginLeft: -32, marginTop: -32,
          border: "1.5px solid rgba(255,255,255,0.88)",
          borderRadius: "50%",
          pointerEvents: "none",
          transformOrigin: "center center",
          opacity: 0,
        }}
      />

      {/* Collision layer */}
      <div
        ref={collisionRef}
        style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <div ref={sRef} style={{ ...collisionLetter, transform: "translateX(-200vw)" }}>S</div>
        <div ref={bRef} style={{ ...collisionLetter, transform: "translateX(200vw)" }}>B</div>
      </div>

      {/* Name layer (tilted, fades in after collision) */}
      <div
        ref={nameLayerRef}
        style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          pointerEvents: "none",
          transformOrigin: "center center",
          opacity: 0,
        }}
      >
        {/* SWARNENDU row */}
        <div
          ref={rowSRef}
          style={{ display: "flex", alignItems: "baseline", lineHeight: 0.88 }}
        >
          <span style={nameLetter}>S</span>
          <div ref={warnenduRef} style={{ display: "inline-block", clipPath: "inset(0 100% 0 0)" }}>
            <span style={nameLetter}>WARNENDU</span>
          </div>
        </div>

        {/* BANERJEE row */}
        <div
          ref={rowBRef}
          style={{ display: "flex", alignItems: "baseline", lineHeight: 0.88, marginTop: "0.04em" }}
        >
          <span style={nameLetter}>B</span>
          <div ref={anerjeeRef} style={{ display: "inline-block", clipPath: "inset(0 100% 0 0)" }}>
            <span style={nameLetter}>ANERJEE</span>
          </div>
        </div>
      </div>

      {/* Skip button */}
      <button
        onClick={handleSkip}
        style={{
          position: "absolute", bottom: 32, right: 32, zIndex: 1,
          fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.3)",
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.1)",
          padding: "8px 16px", cursor: "pointer",
          transition: "color 0.2s, border-color 0.2s",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.color = "rgba(255,255,255,0.65)";
          el.style.borderColor = "rgba(255,255,255,0.3)";
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLButtonElement;
          el.style.color = "rgba(255,255,255,0.3)";
          el.style.borderColor = "rgba(255,255,255,0.1)";
        }}
      >
        Skip →
      </button>
    </div>
  );
}

// ── Style helpers ───────────────────────────────────────────────────

const MONO_FONT = "var(--font-mono, 'JetBrains Mono', monospace)";

function tagStyle(
  top?: string, right?: string, bottom?: string, left?: string
): React.CSSProperties {
  return {
    position: "absolute",
    ...(top    && { top }),
    ...(right  && { right }),
    ...(bottom && { bottom }),
    ...(left   && { left }),
    fontFamily: MONO_FONT,
    fontSize: 10,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "rgba(255,255,255,0.25)",
    whiteSpace: "nowrap",
  };
}

const collisionLetter: React.CSSProperties = {
  fontFamily: ANTON,
  fontSize: COLL_SIZE,
  color: "#FFFFFF",
  lineHeight: 1,
  userSelect: "none",
};

const nameLetter: React.CSSProperties = {
  fontFamily: ANTON,
  fontSize: NAME_SIZE,
  color: "#FFFFFF",
  letterSpacing: "-0.02em",
  display: "inline-block",
};
