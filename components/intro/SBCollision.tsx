"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;
const BODY    = `var(--font-space, 'Space Grotesk', sans-serif)`;

export function SBCollision({ onComplete }: { onComplete: () => void }) {
  const wrapperRef      = useRef<HTMLDivElement>(null);
  const sLetterRef      = useRef<HTMLDivElement>(null);
  const bLetterRef      = useRef<HTMLDivElement>(null);
  const shockwaveRef    = useRef<HTMLDivElement>(null);
  const shockwave2Ref   = useRef<HTMLDivElement>(null);
  const revealRef       = useRef<HTMLDivElement>(null);
  const warnenduRef     = useRef<HTMLSpanElement>(null);
  const anerjeeRef      = useRef<HTMLSpanElement>(null);
  const photoRef        = useRef<HTMLDivElement>(null);
  const subtitleRef     = useRef<HTMLDivElement>(null);
  const ctaRef          = useRef<HTMLDivElement>(null);
  const tlRef           = useRef<gsap.core.Timeline | null>(null);
  const [photoExists, setPhotoExists] = useState(true);

  const exit = () => {
    if (tlRef.current) tlRef.current.kill();
    gsap.to(wrapperRef.current, { opacity: 0, duration: 0.55, ease: "power2.in", onComplete });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tlRef.current = tl;

      // Initial state
      gsap.set(sLetterRef.current,    { x: "-120vw" });
      gsap.set(bLetterRef.current,    { x: "120vw" });
      gsap.set(shockwaveRef.current,  { scale: 0, opacity: 0 });
      gsap.set(shockwave2Ref.current, { scale: 0, opacity: 0 });
      gsap.set(revealRef.current,     { opacity: 0 });
      gsap.set(warnenduRef.current,   { x: "108%" });
      gsap.set(anerjeeRef.current,    { x: "108%" });
      gsap.set(photoRef.current,      { opacity: 0, scale: 0.88, y: 8 });
      gsap.set(subtitleRef.current,   { opacity: 0, y: 8 });
      gsap.set(ctaRef.current,        { opacity: 0 });

      // Phase 1: S and B enter
      tl.to([sLetterRef.current, bLetterRef.current], {
        x: 0,
        duration: 0.72,
        ease: "power4.in",
        stagger: 0,
      });

      // Phase 2: Collision shockwave
      tl.to(shockwaveRef.current, {
        scale: 5.5, opacity: 1,
        duration: 0.12, ease: "power2.out",
      }, "-=0.04");
      tl.to(shockwave2Ref.current, {
        scale: 8, opacity: 0.5,
        duration: 0.22, ease: "power1.out",
      }, "<+0.05");

      // Screen shake
      tl.to(wrapperRef.current, {
        keyframes: [
          { x: 10,  duration: 0.055 },
          { x: -10, duration: 0.055 },
          { x: 7,   duration: 0.055 },
          { x: -5,  duration: 0.055 },
          { x: 2,   duration: 0.055 },
          { x: 0,   duration: 0.055 },
        ],
      }, "<");

      // Fade shockwaves
      tl.to([shockwaveRef.current, shockwave2Ref.current], {
        opacity: 0, duration: 0.4,
      }, "-=0.2");

      // Phase 3: Collision letters separate and fade
      tl.to(sLetterRef.current, {
        y: "-38vh", opacity: 0, scale: 0.25,
        duration: 0.75, ease: "power3.out",
      }, "-=0.25");
      tl.to(bLetterRef.current, {
        y: "38vh", opacity: 0, scale: 0.25,
        duration: 0.75, ease: "power3.out",
      }, "<");

      // Phase 4: Reveal name composition
      tl.to(revealRef.current, { opacity: 1, duration: 0.25 }, "-=0.5");

      // Staggered name reveal
      tl.to(warnenduRef.current, {
        x: "0%", duration: 0.68, ease: "power3.out",
      }, "-=0.18");
      tl.to(anerjeeRef.current, {
        x: "0%", duration: 0.68, ease: "power3.out",
      }, "-=0.6");

      // Phase 5: Portrait
      tl.to(photoRef.current, {
        opacity: 1, scale: 1, y: 0,
        duration: 0.55, ease: "power2.out",
      }, "-=0.35");

      // Phase 6: Subtitle
      tl.to(subtitleRef.current, {
        opacity: 1, y: 0,
        duration: 0.4, ease: "power2.out",
      }, "-=0.1");

      // Phase 7: CTA
      tl.to(ctaRef.current, { opacity: 1, duration: 0.35 }, "+=0.15");

      // Phase 8: Auto-advance
      tl.to(wrapperRef.current, {
        opacity: 0,
        duration: 0.65,
        ease: "power2.inOut",
        onComplete,
      }, "+=2.4");

    }, wrapperRef);

    return () => ctx.revert();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 1 }}
      style={{
        position: "fixed", inset: 0,
        background: "#0D0D0E",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        overflow: "hidden",
      }}
    >
      {/* Shockwave rings */}
      <div ref={shockwaveRef} style={{
        position: "absolute",
        width: 100, height: 100,
        borderRadius: "50%",
        border: "2px solid rgba(200,16,46,0.65)",
        pointerEvents: "none",
      }} />
      <div ref={shockwave2Ref} style={{
        position: "absolute",
        width: 70, height: 70,
        borderRadius: "50%",
        border: "1px solid rgba(200,16,46,0.35)",
        pointerEvents: "none",
      }} />

      {/* Collision S */}
      <div ref={sLetterRef} style={{
        position: "absolute",
        fontFamily: DISPLAY,
        fontSize: "clamp(10rem, 24vw, 38rem)",
        fontWeight: 800,
        color: "#C8102E",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        letterSpacing: "-0.06em",
      }}>
        S
      </div>

      {/* Collision B */}
      <div ref={bLetterRef} style={{
        position: "absolute",
        fontFamily: DISPLAY,
        fontSize: "clamp(10rem, 24vw, 38rem)",
        fontWeight: 800,
        color: "#C8102E",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        letterSpacing: "-0.06em",
      }}>
        B
      </div>

      {/* Reveal composition */}
      <div ref={revealRef} style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "clamp(14px, 2.2vh, 26px)",
        textAlign: "center",
      }}>

        {/* SWARNENDU */}
        <div style={{
          display: "flex",
          alignItems: "baseline",
          fontFamily: DISPLAY,
          fontWeight: 800,
          fontSize: "clamp(2.6rem, 5.5vw, 7rem)",
          letterSpacing: "-0.045em",
          lineHeight: 1,
          color: "#F0EEE6",
        }}>
          <span style={{ color: "#C8102E", flexShrink: 0 }}>S</span>
          <div style={{ overflow: "hidden" }}>
            <span ref={warnenduRef} style={{ display: "block" }}>WARNENDU</span>
          </div>
        </div>

        {/* Portrait */}
        <div ref={photoRef} style={{
          width: "clamp(80px, 12vw, 150px)",
          aspectRatio: "4/5",
          borderRadius: "7px",
          overflow: "hidden",
          background: "rgba(200,16,46,0.08)",
          border: "1px solid rgba(200,16,46,0.22)",
          flexShrink: 0,
        }}>
          {photoExists ? (
            <img
              src="/images/pic1.jpg"
              alt="Swarnendu Banerjee"
              onError={() => setPhotoExists(false)}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          ) : (
            <div style={{
              width: "100%", height: "100%",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexDirection: "column", gap: 6,
            }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(200,16,46,0.15)" }} />
              <span style={{ fontFamily: MONO, fontSize: 8, color: "rgba(240,238,230,0.25)", letterSpacing: "0.3em" }}>SB</span>
            </div>
          )}
        </div>

        {/* BANERJEE */}
        <div style={{
          display: "flex",
          alignItems: "baseline",
          fontFamily: DISPLAY,
          fontWeight: 800,
          fontSize: "clamp(2.6rem, 5.5vw, 7rem)",
          letterSpacing: "-0.045em",
          lineHeight: 1,
          color: "#F0EEE6",
        }}>
          <span style={{ color: "#C8102E", flexShrink: 0 }}>B</span>
          <div style={{ overflow: "hidden" }}>
            <span ref={anerjeeRef} style={{ display: "block" }}>ANERJEE</span>
          </div>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef} style={{
          fontFamily: MONO,
          fontSize: "clamp(0.6rem, 1vw, 0.8rem)",
          letterSpacing: "0.26em",
          textTransform: "uppercase",
          color: "rgba(240,238,230,0.38)",
          marginTop: 4,
        }}>
          Software Engineer&nbsp;&nbsp;·&nbsp;&nbsp;AI Systems&nbsp;&nbsp;·&nbsp;&nbsp;Infrastructure
        </div>
      </div>

      {/* CTA Buttons */}
      <div ref={ctaRef} style={{
        position: "absolute",
        bottom: "clamp(2rem, 5vh, 4rem)",
        display: "flex",
        gap: 12,
        alignItems: "center",
      }}>
        <button
          onClick={exit}
          style={{
            fontFamily: MONO,
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            background: "#C8102E",
            border: "none",
            color: "#F0EEE6",
            padding: "11px 28px",
            borderRadius: "4px",
            cursor: "pointer",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
        >
          Enter Portfolio
        </button>
        <button
          onClick={exit}
          style={{
            fontFamily: MONO,
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            background: "transparent",
            border: "1px solid rgba(240,238,230,0.15)",
            color: "rgba(240,238,230,0.35)",
            padding: "11px 24px",
            borderRadius: "4px",
            cursor: "pointer",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "rgba(240,238,230,0.3)";
            e.currentTarget.style.color = "rgba(240,238,230,0.6)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "rgba(240,238,230,0.15)";
            e.currentTarget.style.color = "rgba(240,238,230,0.35)";
          }}
        >
          Skip
        </button>
      </div>

      {/* Ambient grain overlay */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        opacity: 0.025,
        pointerEvents: "none",
        zIndex: 1,
      }} />
    </motion.div>
  );
}
