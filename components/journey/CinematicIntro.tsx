"use client";

import { forwardRef, useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";

interface CinematicIntroProps {
  onComplete: () => void;
}

/* Letter-split span for GSAP stagger targeting */
const NameLetters = forwardRef<HTMLSpanElement, { text: string; className?: string }>(
  ({ text, className }, ref) => (
    <span ref={ref} className={className} aria-label={text}>
      {text.split("").map((char, i) => (
        <span key={i} className="inline-block">{char}</span>
      ))}
    </span>
  )
);
NameLetters.displayName = "NameLetters";

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [visible, setVisible] = useState(true);
  const introRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const sLetterRef = useRef<HTMLSpanElement>(null);
  const sLineRef = useRef<HTMLDivElement>(null);
  const sNameRef = useRef<HTMLSpanElement>(null);
  const bLetterRef = useRef<HTMLSpanElement>(null);
  const bLineRef = useRef<HTMLDivElement>(null);
  const bNameRef = useRef<HTMLSpanElement>(null);
  const initRef = useRef<HTMLParagraphElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const exit = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    gsap.to(introRef.current, {
      opacity: 0,
      duration: 0.75,
      ease: "power2.inOut",
      onComplete: () => {
        setVisible(false);
        onComplete();
      },
    });
  }, [onComplete]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15, onComplete: exit });
      tlRef.current = tl;

      // Wrapper fades in
      tl.from(introRef.current, { opacity: 0, duration: 0.35 });

      // Portrait reveals + zoom
      tl.from(
        portraitRef.current,
        { opacity: 0, scale: 1.07, duration: 1.4, ease: "power3.out" },
        "+=0.05"
      );

      // Skip hint
      tl.from(skipRef.current, { opacity: 0, duration: 0.4 }, "-=0.5");

      // S letter slides in
      tl.from(sLetterRef.current, { opacity: 0, x: -18, duration: 0.4, ease: "power2.out" }, "+=0.25");

      // S line extends
      tl.from(sLineRef.current, {
        scaleX: 0, duration: 0.42, ease: "power2.inOut", transformOrigin: "left center",
      }, "-=0.08");

      // SWARNENDU — letter by letter
      if (sNameRef.current) {
        tl.from(sNameRef.current.querySelectorAll("span"), {
          opacity: 0, duration: 0.07, stagger: 0.052,
        }, "-=0.1");
      }

      // B letter
      tl.from(bLetterRef.current, { opacity: 0, x: -18, duration: 0.4, ease: "power2.out" }, "+=0.08");

      // B line
      tl.from(bLineRef.current, {
        scaleX: 0, duration: 0.42, ease: "power2.inOut", transformOrigin: "left center",
      }, "-=0.08");

      // BANERJEE
      if (bNameRef.current) {
        tl.from(bNameRef.current.querySelectorAll("span"), {
          opacity: 0, duration: 0.07, stagger: 0.052,
        }, "-=0.1");
      }

      // "INITIALIZING EXPERIENCE"
      tl.from(initRef.current, { opacity: 0, y: 6, duration: 0.45 }, "+=0.3");

      // Progress bar fills
      tl.from(progressBarRef.current, {
        scaleX: 0, duration: 1.55, ease: "power1.inOut", transformOrigin: "left center",
      }, "+=0.08");

      // Tagline
      tl.from(taglineRef.current, { opacity: 0, duration: 0.5 }, "-=0.65");

      // Hold, then auto-exit
      tl.to({}, { duration: 0.7 });
    });

    return () => {
      ctx.revert();
    };
  }, [exit]);

  if (!visible) return null;

  return (
    <div
      ref={introRef}
      className="fixed inset-0 z-[200] bg-[#020204] flex items-center justify-center overflow-hidden grain-overlay"
    >
      {/* Radial vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 72% 72% at 50% 48%, transparent 35%, rgba(0,0,0,0.88) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative flex flex-col items-center w-full max-w-xl mx-auto px-6 select-none">

        {/* Portrait */}
        <div ref={portraitRef} className="relative w-60 h-76 md:w-68 md:h-88 mb-10">
          {/* Corner brackets */}
          {(["top-0 left-0 border-t border-l","top-0 right-0 border-t border-r","bottom-0 left-0 border-b border-l","bottom-0 right-0 border-b border-r"] as const).map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-5 h-5 border-white/18`} />
          ))}

          {/* Frame */}
          <div className="absolute inset-2 border border-white/[0.055] bg-[#09080e] overflow-hidden">
            {/* Bottom gradient overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to top, rgba(2,2,4,0.65) 0%, transparent 55%)" }}
            />
            {/* ↓ Replace inner div contents with <Image> when photograph is ready */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center pointer-events-none">
                <div className="w-20 h-20 rounded-full border border-dashed border-white/[0.09] mx-auto mb-4 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08]" />
                </div>
                <p className="text-white/[0.08] text-[9px] font-mono tracking-[0.3em] uppercase">photograph</p>
              </div>
            </div>
          </div>
        </div>

        {/* Identity block */}
        <div className="w-full max-w-sm space-y-3 mb-10">
          {/* S row */}
          <div className="flex items-center gap-4">
            <span
              ref={sLetterRef}
              className="text-[2.8rem] font-bold text-white leading-none w-10 shrink-0"
            >
              S
            </span>
            <div ref={sLineRef} className="h-px flex-1 bg-white/18" />
            <NameLetters
              ref={sNameRef}
              text="SWARNENDU"
              className="text-[11px] font-mono tracking-[0.22em] text-white/65"
            />
          </div>

          {/* B row */}
          <div className="flex items-center gap-4">
            <span
              ref={bLetterRef}
              className="text-[2.8rem] font-bold text-white leading-none w-10 shrink-0"
            >
              B
            </span>
            <div ref={bLineRef} className="h-px flex-1 bg-white/18" />
            <NameLetters
              ref={bNameRef}
              text="BANERJEE"
              className="text-[11px] font-mono tracking-[0.22em] text-white/65"
            />
          </div>
        </div>

        {/* Loading */}
        <div className="w-full max-w-xs space-y-3">
          <p
            ref={initRef}
            className="text-[8px] font-mono text-white/22 tracking-[0.28em] uppercase text-center"
          >
            Initializing Experience
          </p>
          <div className="relative h-px w-full bg-white/[0.07] overflow-hidden">
            <div ref={progressBarRef} className="absolute inset-0 bg-white/45" />
          </div>
          <p
            ref={taglineRef}
            className="text-[8px] font-mono text-white/13 tracking-[0.3em] uppercase text-center"
          >
            A Life in Progress
          </p>
        </div>
      </div>

      {/* Skip */}
      <button
        ref={skipRef}
        onClick={exit}
        className="absolute top-5 right-6 text-[9px] font-mono text-white/18 hover:text-white/55 tracking-[0.2em] uppercase transition-colors duration-200"
        aria-label="Skip introduction"
      >
        Skip ↗
      </button>
    </div>
  );
}
