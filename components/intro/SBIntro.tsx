"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

interface Props { onComplete: () => void; }

const DISPLAY_FONT = `'Manrope', var(--font-manrope, sans-serif)`;
const LABEL_FONT   = `'Space Grotesk', var(--font-space, sans-serif)`;
const MONO_FONT    = `var(--font-mono, 'Courier New', monospace)`;

export function SBIntro({ onComplete }: Props) {
  const wrapRef   = useRef<HTMLDivElement>(null);
  const flashRef  = useRef<HTMLDivElement>(null);
  const composRef = useRef<HTMLDivElement>(null);
  const lineARef  = useRef<HTMLDivElement>(null);
  const lineBRef  = useRef<HTMLDivElement>(null);
  const tlRef     = useRef<gsap.core.Timeline | null>(null);

  const exit = useCallback((fast: boolean) => {
    if (tlRef.current) tlRef.current.kill();
    gsap.to(wrapRef.current, {
      opacity: 0, duration: fast ? 0.25 : 0.65, ease: "power2.inOut", onComplete,
    });
  }, [onComplete]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Initial state ── */
      gsap.set(composRef.current, {
        rotateX: -5,
        rotateZ: -1.5,
        transformPerspective: 1200,
        transformOrigin: "left center",
        scale: 1,
      });
      gsap.set(lineARef.current, { y: 110, opacity: 0 });
      gsap.set(lineBRef.current, { y: 110, opacity: 0 });
      gsap.set(flashRef.current, { opacity: 0 });

      const tl = gsap.timeline();
      tlRef.current = tl;

      /* ── SWARNENDU slams in ── */
      tl.to(lineARef.current, { y: 0, opacity: 1, duration: 0.65, ease: "power4.out" }, 0.3);
      tl.to(flashRef.current, { opacity: 0.38, duration: 0.03 }, 0.3);
      tl.to(flashRef.current, { opacity: 0, duration: 0.55, ease: "power2.out" }, 0.33);

      /* ── BANERJEE slams in ── */
      tl.to(lineBRef.current, { y: 0, opacity: 1, duration: 0.65, ease: "power4.out" }, 0.52);
      tl.to(flashRef.current, { opacity: 0.28, duration: 0.03 }, 0.52);
      tl.to(flashRef.current, { opacity: 0, duration: 0.55, ease: "power2.out" }, 0.55);

      /* ── subtle cinematic breathe during hold ── */
      tl.to(composRef.current, { scale: 1.016, duration: 3.0, ease: "sine.inOut" }, 1.1);

      /* ── auto-exit ── */
      tl.to(wrapRef.current, {
        opacity: 0, duration: 0.9, ease: "power2.inOut", onComplete,
      }, 3.5);

    }, wrapRef);
    return () => ctx.revert();
  }, []); /* eslint-disable-line react-hooks/exhaustive-deps */

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed", inset: 0,
        background: "#000",
        zIndex: 1000,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      {/* crimson impact flash */}
      <div ref={flashRef} style={{
        position: "fixed", inset: 0,
        background: "#C8102E",
        opacity: 0, pointerEvents: "none", zIndex: 20,
      }} />

      {/* edge vignette — deepens corners */}
      <div aria-hidden="true" style={{
        position: "fixed", inset: 0,
        background: "radial-gradient(ellipse at 38% 50%, transparent 30%, rgba(0,0,0,0.72) 100%)",
        pointerEvents: "none", zIndex: 4,
      }} />

      {/* film grain */}
      <div aria-hidden="true" style={{
        position: "fixed", inset: "-50%", width: "200%", height: "200%",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        opacity: 0.05, pointerEvents: "none", zIndex: 1,
      }} />

      {/* skip */}
      <button
        onClick={() => exit(true)}
        style={{
          position: "fixed", top: 24, right: 32, zIndex: 30,
          background: "transparent", border: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255,255,255,0.3)", fontFamily: LABEL_FONT,
          fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase",
          padding: "8px 18px", cursor: "pointer", transition: "border-color 0.2s, color 0.2s",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.borderColor = "rgba(200,16,46,0.5)";
          e.currentTarget.style.color = "rgba(200,16,46,0.75)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          e.currentTarget.style.color = "rgba(255,255,255,0.3)";
        }}
      >Skip</button>

      {/* typographic composition — tilted cinematic slab */}
      <div
        ref={composRef}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          width: "100%",
          paddingLeft: "clamp(1.5rem, 4vw, 5rem)",
          zIndex: 5,
          overflow: "visible",
        }}
      >
        {/* SWARNENDU — upper line */}
        <div ref={lineARef} style={{ overflow: "visible" }}>
          <span style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: "clamp(3rem, 15vw, 18rem)",
            letterSpacing: "-0.03em",
            color: "#C8102E",
            lineHeight: 0.88,
            display: "block",
            whiteSpace: "nowrap",
          }}>SWARNENDU</span>
        </div>

        {/* BANERJEE — dominant lower line, bleeds right like "WORLD BEHIND" */}
        <div ref={lineBRef} style={{ overflow: "visible" }}>
          <span style={{
            fontFamily: DISPLAY_FONT,
            fontWeight: 900,
            fontSize: "clamp(4rem, 20vw, 24rem)",
            letterSpacing: "-0.03em",
            color: "#C8102E",
            lineHeight: 0.88,
            display: "block",
            whiteSpace: "nowrap",
          }}>BANERJEE</span>
        </div>
      </div>

      {/* watermark */}
      <div style={{
        position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
        fontFamily: MONO_FONT, fontSize: 9, letterSpacing: "0.3em",
        textTransform: "uppercase", color: "rgba(255,255,255,0.08)",
        pointerEvents: "none", zIndex: 2, whiteSpace: "nowrap",
      }}>SB — 2025</div>
    </div>
  );
}
