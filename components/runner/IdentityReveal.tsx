"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface Props { onComplete: () => void; }

export function IdentityReveal({ onComplete }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const firstNameRef = useRef<HTMLDivElement>(null);
  const lastNameRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tlRef.current = tl;

      const fnSpans = firstNameRef.current!.querySelectorAll("span");
      const lnSpans = lastNameRef.current!.querySelectorAll("span");
      const fnFirst = fnSpans[0];
      const fnRest = Array.from(fnSpans).slice(1);
      const lnFirst = lnSpans[0];
      const lnRest = Array.from(lnSpans).slice(1);

      /* ── 1. Photo emerges ── */
      tl.fromTo(
        photoRef.current,
        { opacity: 0, scale: 0.88, filter: "blur(24px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "expo.out" },
        0
      );

      /* ── 2. S punches in ── */
      tl.fromTo(
        fnFirst,
        { opacity: 0, scale: 1.9, filter: "blur(28px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "expo.out" },
        0.5
      );

      /* ── 3. WARNENDU emerges ── */
      tl.fromTo(
        fnRest,
        { opacity: 0, x: -20, filter: "blur(14px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.55, stagger: 0.04, ease: "power4.out" },
        0.9
      );

      /* ── 4. B punches in ── */
      tl.fromTo(
        lnFirst,
        { opacity: 0, scale: 1.9, filter: "blur(28px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "expo.out" },
        1.4
      );

      /* ── 5. ANERJEE emerges ── */
      tl.fromTo(
        lnRest,
        { opacity: 0, x: -20, filter: "blur(14px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.55, stagger: 0.04, ease: "power4.out" },
        1.8
      );

      /* ── 6. Tagline ── */
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 10, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.7, ease: "power3.out" },
        2.4
      );

      /* ── 7. Hold then exit ── */
      tl.to({}, { duration: 1.4 });
      tl.to(containerRef.current, {
        opacity: 0, scale: 1.03, duration: 0.9, ease: "expo.inOut",
        onComplete,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  const handleSkip = () => {
    tlRef.current?.kill();
    gsap.to(containerRef.current, { opacity: 0, duration: 0.35, onComplete });
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed", inset: 0, zIndex: 1000,
        background: "#000",
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 0,
        overflow: "hidden",
      }}
    >
      {/* Background atmospheric glow */}
      <div
        aria-hidden
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(ellipse 55% 55% at 50% 50%, rgba(50,30,110,0.14) 0%, transparent 70%)",
        }}
      />

      {/* SWARNENDU */}
      <div
        ref={firstNameRef}
        style={{
          display: "flex",
          fontSize: "clamp(2.8rem, 9.5vw, 10rem)",
          fontWeight: 900,
          letterSpacing: "-0.045em",
          color: "#f0f2ff",
          lineHeight: 1,
          marginBottom: "clamp(1.2rem, 3vw, 3rem)",
          userSelect: "none",
        }}
      >
        {"SWARNENDU".split("").map((c, i) => (
          <span key={i} style={{ display: "inline-block", opacity: 0 }}>{c}</span>
        ))}
      </div>

      {/* Photo */}
      <div
        ref={photoRef}
        style={{
          opacity: 0,
          width: "clamp(130px, 18vw, 220px)",
          height: "clamp(160px, 22vw, 270px)",
          position: "relative",
          flexShrink: 0,
        }}
      >
        {/* Frame */}
        <div
          style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(145deg, #0d1020 0%, #080c18 100%)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: [
              "0 0 0 1px rgba(255,255,255,0.03)",
              "0 30px 70px rgba(0,0,0,0.65)",
              "0 0 90px rgba(129,140,248,0.09)",
            ].join(","),
          }}
        >
          {/* Glass sheen */}
          <div
            aria-hidden
            style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, rgba(255,255,255,0.045) 0%, transparent 55%)",
              zIndex: 1,
            }}
          />
          {/* Placeholder SB monogram */}
          <div
            style={{
              position: "absolute", inset: 0, zIndex: 2,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 4,
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)", fontSize: "clamp(2rem, 5vw, 4rem)",
                fontWeight: 900, letterSpacing: "-0.06em",
                color: "rgba(255,255,255,0.07)",
              }}
            >
              SB
            </div>
            <div
              style={{
                width: "40%", height: 1,
                background: "rgba(255,255,255,0.05)",
              }}
            />
            <div
              style={{
                fontFamily: "var(--font-mono)", fontSize: "clamp(0.45rem, 1vw, 0.65rem)",
                letterSpacing: "0.25em", textTransform: "uppercase",
                color: "rgba(255,255,255,0.1)",
              }}
            >
              photograph
            </div>
          </div>
          {/* Chromatic aberration */}
          <div
            aria-hidden
            style={{
              position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none",
              boxShadow: "inset -2px 0 0 rgba(255,30,80,0.06), inset 2px 0 0 rgba(30,80,255,0.06)",
            }}
          />
        </div>
      </div>

      {/* BANERJEE */}
      <div
        ref={lastNameRef}
        style={{
          display: "flex",
          fontSize: "clamp(2.8rem, 9.5vw, 10rem)",
          fontWeight: 900,
          letterSpacing: "-0.045em",
          color: "#f0f2ff",
          lineHeight: 1,
          marginTop: "clamp(1.2rem, 3vw, 3rem)",
          userSelect: "none",
        }}
      >
        {"BANERJEE".split("").map((c, i) => (
          <span key={i} style={{ display: "inline-block", opacity: 0 }}>{c}</span>
        ))}
      </div>

      {/* Tagline */}
      <div
        ref={taglineRef}
        style={{
          opacity: 0,
          marginTop: "clamp(1.8rem, 4vw, 4rem)",
          textAlign: "center",
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
        }}
      >
        <p style={{ fontSize: "clamp(0.6rem, 1.2vw, 0.75rem)", color: "rgba(255,255,255,0.22)" }}>
          Computer Science · Engineering
        </p>
        <p style={{ fontSize: "clamp(0.5rem, 1vw, 0.6rem)", color: "rgba(255,255,255,0.1)", marginTop: "0.4em" }}>
          Run Your Story ↓
        </p>
      </div>

      {/* Skip */}
      <button
        onClick={handleSkip}
        style={{
          position: "absolute", bottom: "2.5rem", right: "2.5rem",
          fontFamily: "var(--font-mono)", fontSize: "0.65rem",
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: "rgba(255,255,255,0.18)",
          background: "none", border: "none", cursor: "pointer",
          transition: "color 0.2s",
          padding: "0.5rem 0",
        }}
        onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.color = "rgba(255,255,255,0.55)")}
        onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.color = "rgba(255,255,255,0.18)")}
      >
        Skip →
      </button>
    </div>
  );
}
