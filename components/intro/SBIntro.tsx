"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";

interface Props {
  onComplete: () => void;
}

const WARNENDU = ["W","A","R","N","E","N","D","U"] as const;
const ANERJEE  = ["A","N","E","R","J","E","E"] as const;

/* ─── shared style values ─── */
const DISPLAY_FONT = `'Manrope', var(--font-manrope, sans-serif)`;
const LABEL_FONT   = `'Space Grotesk', var(--font-space, sans-serif)`;
const MONO_FONT    = `var(--font-mono, 'Courier New', monospace)`;

export function SBIntro({ onComplete }: Props) {
  /* ── refs for every animated element ── */
  const wrapRef      = useRef<HTMLDivElement>(null);
  const shakeRef     = useRef<HTMLDivElement>(null);
  const flashRef     = useRef<HTMLDivElement>(null);
  const bigSRef      = useRef<HTMLDivElement>(null);
  const bigBRef      = useRef<HTMLDivElement>(null);
  const nameRef      = useRef<HTMLDivElement>(null);
  const sLetRef      = useRef<HTMLSpanElement>(null);
  const bLetRef      = useRef<HTMLSpanElement>(null);
  const warnendRefs  = useRef<(HTMLSpanElement | null)[]>([]);
  const anerjeRefs   = useRef<(HTMLSpanElement | null)[]>([]);
  const photoRef     = useRef<HTMLDivElement>(null);
  const taglineRef   = useRef<HTMLDivElement>(null);
  const ctaRef       = useRef<HTMLDivElement>(null);
  const tlRef        = useRef<gsap.core.Timeline | null>(null);

  /* ── exit handler (called by skip or CTA) ── */
  const exit = useCallback((fast: boolean) => {
    if (tlRef.current) tlRef.current.kill();
    gsap.to(wrapRef.current, {
      opacity: 0,
      duration: fast ? 0.25 : 0.55,
      ease: "power2.inOut",
      onComplete,
    });
  }, [onComplete]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const vw = window.innerWidth;

      /* ── initial states ── */
      gsap.set(bigSRef.current,  { x: -vw * 1.2, yPercent: -50, opacity: 0 });
      gsap.set(bigBRef.current,  { x:  vw * 1.2, yPercent: -50, opacity: 0 });
      gsap.set(flashRef.current, { opacity: 0 });
      gsap.set(nameRef.current,  { opacity: 0 });
      gsap.set([sLetRef.current, bLetRef.current], { opacity: 0 });
      gsap.set(
        [...warnendRefs.current, ...anerjeRefs.current].filter(Boolean),
        { opacity: 0, x: -20, filter: "blur(12px)" }
      );
      gsap.set(photoRef.current,   { opacity: 0, scale: 0.93, y: 18 });
      gsap.set(taglineRef.current, { opacity: 0, y: 22 });
      gsap.set(ctaRef.current,     { opacity: 0, y: 14 });

      const tl = gsap.timeline();
      tlRef.current = tl;

      /* ═══════════════════════════════════════
         PHASE 1 — Letters fly in (0.2 → 1.15s)
         ═══════════════════════════════════════ */
      tl.to(bigSRef.current, {
        x: 0, opacity: 1,
        duration: 0.95, ease: "power4.in",
      }, 0.2);
      tl.to(bigBRef.current, {
        x: 0, opacity: 1,
        duration: 0.95, ease: "power4.in",
      }, 0.2);                      /* same start = simultaneous */

      /* ═══════════════════════════════════════
         PHASE 2 — Collision impact
         ═══════════════════════════════════════ */

      /* compress on impact */
      tl.to([bigSRef.current, bigBRef.current], {
        scaleX: 0.76, duration: 0.065, ease: "power4.in",
      });

      /* red flash */
      tl.to(flashRef.current, { opacity: 1, duration: 0.04 }, "<");

      /* screen shake */
      tl.to(shakeRef.current, { x: 16,  duration: 0.045, ease: "none" });
      tl.to(shakeRef.current, { x: -13, duration: 0.04,  ease: "none" });
      tl.to(shakeRef.current, { x: 8,   duration: 0.04,  ease: "none" });
      tl.to(shakeRef.current, { x: -5,  duration: 0.04,  ease: "none" });
      tl.to(shakeRef.current, { x: 2,   duration: 0.04,  ease: "none" });
      tl.to(shakeRef.current, { x: 0,   duration: 0.12,  ease: "elastic.out(1,0.4)" });

      /* flash out + elastic rebound */
      tl.to(flashRef.current, { opacity: 0, duration: 0.35 }, "<-0.15");
      tl.to([bigSRef.current, bigBRef.current], {
        scaleX: 1.12, duration: 0.11, ease: "power3.out",
      }, "<");
      tl.to([bigSRef.current, bigBRef.current], {
        scaleX: 1, duration: 0.45, ease: "elastic.out(1, 0.35)",
      });

      /* chromatic fringe (subtle red-shift on the letters) */
      tl.to([bigSRef.current, bigBRef.current], {
        textShadow: "4px 0 8px rgba(200,16,46,0.6), -4px 0 8px rgba(200,16,46,0.4)",
        duration: 0.08,
      }, "<-0.5");
      tl.to([bigSRef.current, bigBRef.current], {
        textShadow: "0 0 0 rgba(0,0,0,0)",
        duration: 0.6,
      });

      /* ═══════════════════════════════════════
         PHASE 3 — Big letters dissolve, name assembles
         ═══════════════════════════════════════ */
      tl.to([bigSRef.current, bigBRef.current], {
        opacity: 0, scale: 0.3, filter: "blur(32px)",
        duration: 0.5, ease: "power3.in",
      }, "+=0.3");

      /* name block appears */
      tl.set(nameRef.current, { opacity: 1 }, "<+0.18");

      /* S and B initials punch in */
      tl.fromTo(
        [sLetRef.current, bLetRef.current],
        { opacity: 0, scale: 1.6, filter: "blur(16px)" },
        { opacity: 1, scale: 1,   filter: "blur(0px)", duration: 0.5, ease: "expo.out" },
        "<+0.05"
      );

      /* WARNENDU letters stagger in */
      tl.to([...warnendRefs.current].filter(Boolean), {
        opacity: 1, x: 0, filter: "blur(0px)",
        duration: 0.5, stagger: 0.038, ease: "power4.out",
      }, "<+0.12");

      /* ANERJEE letters stagger in */
      tl.to([...anerjeRefs.current].filter(Boolean), {
        opacity: 1, x: 0, filter: "blur(0px)",
        duration: 0.5, stagger: 0.038, ease: "power4.out",
      }, "<+0.1");

      /* ═══════════════════════════════════════
         PHASE 4 — Title card: photo + tagline + CTA
         ═══════════════════════════════════════ */
      tl.to(photoRef.current, {
        opacity: 1, scale: 1, y: 0,
        duration: 0.75, ease: "power3.out",
      }, "+=0.35");

      tl.to(taglineRef.current, {
        opacity: 1, y: 0,
        duration: 0.6, ease: "power3.out",
      }, "<+0.3");

      tl.to(ctaRef.current, {
        opacity: 1, y: 0,
        duration: 0.5, ease: "power3.out",
      }, "<+0.4");

    }, wrapRef);

    return () => ctx.revert();
  }, []); /* eslint-disable-line react-hooks/exhaustive-deps */

  /* ── render ── */
  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed",
        inset: 0,
        background: "radial-gradient(ellipse at 55% 45%, #1a0608 0%, #0D0D0D 65%)",
        zIndex: 1000,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Red flash overlay ── */}
      <div
        ref={flashRef}
        style={{
          position: "fixed",
          inset: 0,
          background: "radial-gradient(ellipse at center, rgba(200,16,46,0.9) 0%, rgba(100,8,20,0.6) 60%, transparent 100%)",
          opacity: 0,
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      {/* ── Grain texture ── */}
      <div
        aria-hidden="true"
        className="grain-layer"
        style={{
          position: "fixed",
          inset: "-50%",
          width: "200%",
          height: "200%",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.035,
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* ── Skip button ── */}
      <button
        onClick={() => exit(true)}
        style={{
          position: "fixed",
          top: 24,
          right: 32,
          zIndex: 30,
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.1)",
          color: "rgba(255,255,255,0.3)",
          fontFamily: LABEL_FONT,
          fontSize: 10,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          padding: "8px 18px",
          cursor: "pointer",
          transition: "border-color 0.2s, color 0.2s",
        }}
        onMouseEnter={e => {
          const b = e.currentTarget;
          b.style.borderColor = "rgba(200,16,46,0.5)";
          b.style.color = "rgba(200,16,46,0.75)";
        }}
        onMouseLeave={e => {
          const b = e.currentTarget;
          b.style.borderColor = "rgba(255,255,255,0.1)";
          b.style.color = "rgba(255,255,255,0.3)";
        }}
      >
        Skip
      </button>

      {/* ── Shake layer (wraps everything that shakes) ── */}
      <div
        ref={shakeRef}
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        {/* ── Flying S ── */}
        <div
          ref={bigSRef}
          style={{
            position: "fixed",
            right: "50%",
            top: "50%",
            fontFamily: DISPLAY_FONT,
            fontSize: "clamp(8rem, 28vw, 26rem)",
            fontWeight: 900,
            lineHeight: 1,
            color: "#C8102E",
            letterSpacing: "-0.03em",
            userSelect: "none",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          S
        </div>

        {/* ── Flying B ── */}
        <div
          ref={bigBRef}
          style={{
            position: "fixed",
            left: "50%",
            top: "50%",
            fontFamily: DISPLAY_FONT,
            fontSize: "clamp(8rem, 28vw, 26rem)",
            fontWeight: 900,
            lineHeight: 1,
            color: "#C8102E",
            letterSpacing: "-0.03em",
            userSelect: "none",
            pointerEvents: "none",
            zIndex: 10,
          }}
        >
          B
        </div>

        {/* ── Name + photo wrapper ── */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "clamp(2rem, 5vw, 5rem)",
          }}
        >
          {/* Name block */}
          <div ref={nameRef} style={{ display: "flex", flexDirection: "column", gap: "0.04em" }}>

            {/* SWARNENDU */}
            <div style={{ display: "flex", alignItems: "baseline", lineHeight: 1 }}>
              <span
                ref={sLetRef}
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: "clamp(2.8rem, 10vw, 9.5rem)",
                  fontWeight: 900,
                  color: "#C8102E",
                  letterSpacing: "-0.025em",
                  display: "inline-block",
                }}
              >
                S
              </span>
              {WARNENDU.map((ch, i) => (
                <span
                  key={`w${i}`}
                  ref={el => { warnendRefs.current[i] = el; }}
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: "clamp(2.8rem, 10vw, 9.5rem)",
                    fontWeight: 900,
                    color: "#F0EEE6",
                    letterSpacing: "-0.025em",
                    display: "inline-block",
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>

            {/* BANERJEE */}
            <div style={{ display: "flex", alignItems: "baseline", lineHeight: 1 }}>
              <span
                ref={bLetRef}
                style={{
                  fontFamily: DISPLAY_FONT,
                  fontSize: "clamp(2.8rem, 10vw, 9.5rem)",
                  fontWeight: 900,
                  color: "#C8102E",
                  letterSpacing: "-0.025em",
                  display: "inline-block",
                }}
              >
                B
              </span>
              {ANERJEE.map((ch, i) => (
                <span
                  key={`a${i}`}
                  ref={el => { anerjeRefs.current[i] = el; }}
                  style={{
                    fontFamily: DISPLAY_FONT,
                    fontSize: "clamp(2.8rem, 10vw, 9.5rem)",
                    fontWeight: 900,
                    color: "#F0EEE6",
                    letterSpacing: "-0.025em",
                    display: "inline-block",
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
          </div>

          {/* Portrait placeholder */}
          <div
            ref={photoRef}
            style={{
              width: "clamp(90px, 14vw, 200px)",
              aspectRatio: "2 / 3",
              border: "1px solid rgba(200,16,46,0.25)",
              flexShrink: 0,
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Corner marks */}
            {["0 0 0", "0 0 100", "100 100 0", "100 100 100"].map((pos, k) => {
              const [t, r, l] = pos.split(" ").map(Number);
              return (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    top: t === 0 ? 8 : "auto",
                    bottom: t === 100 ? 8 : "auto",
                    right: r === 0 ? "auto" : 8,
                    left: l === 0 ? 8 : "auto",
                    width: 10,
                    height: 10,
                    borderTop:    r !== 0 || t === 0 ? (t === 0 ? "1px solid rgba(200,16,46,0.4)" : "none") : "none",
                    borderLeft:   l === 0 && t === 0 ? "1px solid rgba(200,16,46,0.4)" : "none",
                    borderBottom: t === 100 ? "1px solid rgba(200,16,46,0.4)" : "none",
                    borderRight:  r === 0 && t === 100 ? "1px solid rgba(200,16,46,0.4)" : "none",
                  }}
                />
              );
            })}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  border: "1px dashed rgba(240,238,230,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: "50%",
                    background: "rgba(240,238,230,0.04)",
                  }}
                />
              </div>
              <p
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: 7,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(240,238,230,0.12)",
                  margin: 0,
                }}
              >
                Portrait
              </p>
            </div>
          </div>
        </div>

        {/* ── Tagline ── */}
        <div
          ref={taglineRef}
          style={{
            marginTop: "clamp(1.5rem, 3vw, 2.5rem)",
            display: "flex",
            alignItems: "center",
            gap: "clamp(12px, 2vw, 24px)",
          }}
        >
          <div style={{ width: "clamp(24px, 3vw, 48px)", height: 1, background: "rgba(200,16,46,0.4)" }} />
          <p
            style={{
              fontFamily: MONO_FONT,
              fontSize: "clamp(9px, 1vw, 11px)",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "rgba(240,238,230,0.3)",
              margin: 0,
            }}
          >
            Software Engineer · AI &amp; ML
          </p>
          <div style={{ width: "clamp(24px, 3vw, 48px)", height: 1, background: "rgba(200,16,46,0.4)" }} />
        </div>

        {/* ── CTA ── */}
        <div ref={ctaRef} style={{ marginTop: "clamp(2rem, 4vw, 3.5rem)" }}>
          <button
            onClick={() => exit(false)}
            style={{
              background: "transparent",
              border: "1px solid rgba(200,16,46,0.45)",
              color: "rgba(200,16,46,0.9)",
              fontFamily: LABEL_FONT,
              fontSize: "clamp(10px, 1vw, 11px)",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              padding: "clamp(12px, 1.5vw, 16px) clamp(32px, 4vw, 52px)",
              cursor: "pointer",
              transition: "background 0.25s, border-color 0.25s, color 0.25s",
            }}
            onMouseEnter={e => {
              const b = e.currentTarget;
              b.style.background = "rgba(200,16,46,0.08)";
              b.style.borderColor = "#C8102E";
              b.style.color = "#C8102E";
            }}
            onMouseLeave={e => {
              const b = e.currentTarget;
              b.style.background = "transparent";
              b.style.borderColor = "rgba(200,16,46,0.45)";
              b.style.color = "rgba(200,16,46,0.9)";
            }}
          >
            Enter Portfolio
          </button>
        </div>
      </div>

      {/* ── SB signature watermark ── */}
      <div
        style={{
          position: "fixed",
          bottom: 24,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: MONO_FONT,
          fontSize: 9,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.08)",
          pointerEvents: "none",
          zIndex: 2,
          whiteSpace: "nowrap",
        }}
      >
        SB — 2025
      </div>
    </div>
  );
}
