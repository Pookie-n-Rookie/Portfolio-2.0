"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SUBJECT } from "@/data/portfolioData";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const BODY    = `var(--font-space, 'Space Grotesk', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;

function PhotoSlot({ src, alt, aspectRatio = "4/5" }: { src: string; alt: string; aspectRatio?: string }) {
  const [exists, setExists] = useState(true);
  return (
    <div style={{
      aspectRatio,
      background: "#E8E5DC",
      borderRadius: 8,
      overflow: "hidden",
      position: "relative",
      border: "1px solid rgba(200,16,46,0.08)",
    }}>
      {exists ? (
        <img
          src={src}
          alt={alt}
          onError={() => setExists(false)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(15%)" }}
        />
      ) : (
        <div style={{
          width: "100%", height: "100%",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexDirection: "column", gap: 10,
          background: "#E8E5DC",
        }}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="2" y="2" width="24" height="24" rx="3" stroke="rgba(200,16,46,0.2)" strokeWidth="1.5"/>
            <circle cx="10" cy="10" r="2" fill="rgba(200,16,46,0.2)"/>
            <path d="M2 20l7-7 5 5 4-4 8 8" stroke="rgba(200,16,46,0.2)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: MONO, fontSize: 7, color: "rgba(200,16,46,0.3)", letterSpacing: "0.22em" }}>
            {alt.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}

function FadeIn({ children, delay = 0, direction = "up" }: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const yOffset = direction === "up" ? 24 : 0;
  const xOffset = direction === "left" ? -20 : 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#F0EEE6",
      padding: "clamp(72px,10vh,120px) clamp(28px,5vw,72px) clamp(60px,8vh,100px)",
      position: "relative",
    }}>
      {/* Large section heading */}
      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(200,16,46,0.6)", marginBottom: 14,
        }}>
          01 — Origin
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(2.4rem,6vw,7rem)",
          letterSpacing: "-0.045em", color: "#C8102E",
          lineHeight: 1, maxWidth: "16ch",
          marginBottom: "clamp(3rem,6vh,5.5rem)",
        }}>
          EVERY SYSTEM HAS AN ORIGIN.
        </h2>
      </FadeIn>

      {/* Two-column layout */}
      <style>{`
        .about-grid { display: grid; grid-template-columns: 1fr clamp(200px,30vw,380px); gap: clamp(32px,5vw,72px); }
        @media (max-width: 1023px) { .about-grid { grid-template-columns: 1fr; } }
        .story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(10px,1.5vw,16px); }
        @media (max-width: 639px) { .story-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="about-grid">
        {/* Left: Content */}
        <div>
          <FadeIn delay={0.08}>
            <h1 style={{
              fontFamily: DISPLAY, fontWeight: 800,
              fontSize: "clamp(1.6rem,3vw,2.8rem)",
              letterSpacing: "-0.035em", color: "#171717",
              marginBottom: 8, lineHeight: 1.1,
            }}>
              Swarnendu Banerjee
            </h1>
            <p style={{
              fontFamily: BODY,
              fontSize: "clamp(0.88rem,1.2vw,1.05rem)",
              color: "#77736D", marginBottom: 32,
            }}>
              Software Engineer&nbsp;·&nbsp;AI/ML &amp; AIOps Enthusiast&nbsp;·&nbsp;{SUBJECT.base}
            </p>
          </FadeIn>

          {/* Meta pills */}
          <FadeIn delay={0.12}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
              {["B.E. IT", "Jadavpur University", "CGPA 9.0/10"].map(l => (
                <span key={l} style={{
                  fontFamily: MONO,
                  fontSize: "clamp(7px,0.9vw,9px)",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: l === "CGPA 9.0/10" ? "#C8102E" : "#77736D",
                  background: l === "CGPA 9.0/10" ? "rgba(200,16,46,0.07)" : "rgba(119,115,109,0.08)",
                  border: `1px solid ${l === "CGPA 9.0/10" ? "rgba(200,16,46,0.2)" : "rgba(119,115,109,0.2)"}`,
                  borderRadius: 4,
                  padding: "4px 10px",
                }}>
                  {l}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* Bio */}
          <FadeIn delay={0.16}>
            {SUBJECT.bio.map((p, i) => (
              <p key={i} style={{
                fontFamily: BODY,
                fontSize: "clamp(0.88rem,1.1vw,1rem)",
                color: "rgba(23,23,23,0.72)",
                lineHeight: 1.76,
                marginBottom: 16,
              }}>
                {p}
              </p>
            ))}
          </FadeIn>

          {/* Education */}
          <FadeIn delay={0.2}>
            <div style={{
              marginTop: "clamp(2rem,4vh,3.5rem)",
              marginBottom: "clamp(1.5rem,3vh,2.5rem)",
            }}>
              <div style={{
                fontFamily: MONO, fontSize: "clamp(7px,0.9vw,9px)",
                letterSpacing: "0.26em", textTransform: "uppercase",
                color: "rgba(200,16,46,0.6)", marginBottom: 14,
              }}>
                Education
              </div>
              <div style={{
                background: "rgba(232,229,220,0.6)",
                border: "1px solid rgba(200,16,46,0.1)",
                borderRadius: 10,
                padding: "clamp(16px,2vw,22px)",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                  <div>
                    <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(0.9rem,1.3vw,1.1rem)", color: "#171717" }}>
                      {SUBJECT.education.degree}
                    </div>
                    <div style={{ fontFamily: BODY, fontSize: "clamp(0.78rem,1vw,0.9rem)", color: "#77736D", marginTop: 3 }}>
                      {SUBJECT.education.institution}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: MONO, fontSize: 11, color: "#C8102E", fontWeight: 600 }}>
                      {SUBJECT.education.cgpa}
                    </div>
                    <div style={{ fontFamily: MONO, fontSize: 9, color: "rgba(23,23,23,0.35)", marginTop: 3 }}>
                      {SUBJECT.education.period}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {SUBJECT.education.coursework.map(c => (
                    <span key={c} style={{
                      fontFamily: MONO, fontSize: 8, letterSpacing: "0.08em",
                      color: "#77736D",
                      background: "rgba(255,255,255,0.5)",
                      border: "1px solid rgba(200,16,46,0.1)",
                      borderRadius: 4, padding: "3px 8px",
                    }}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Leadership */}
          <FadeIn delay={0.24}>
            <div style={{ marginBottom: "clamp(1.5rem,3vh,2.5rem)" }}>
              <div style={{
                fontFamily: MONO, fontSize: "clamp(7px,0.9vw,9px)",
                letterSpacing: "0.26em", textTransform: "uppercase",
                color: "rgba(200,16,46,0.6)", marginBottom: 14,
              }}>
                Positions of Responsibility
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {SUBJECT.leadership.map((r, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between",
                    alignItems: "center", flexWrap: "wrap", gap: 10,
                    background: "rgba(232,229,220,0.6)",
                    border: "1px solid rgba(200,16,46,0.08)",
                    borderRadius: 8,
                    padding: "clamp(10px,1.5vw,14px) clamp(12px,1.8vw,18px)",
                  }}>
                    <div>
                      <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: "clamp(0.8rem,1vw,0.9rem)", color: "#171717" }}>
                        {r.role}
                      </div>
                      <div style={{ fontFamily: MONO, fontSize: 9, color: "#77736D", marginTop: 3 }}>
                        {r.org}
                      </div>
                    </div>
                    <span style={{
                      fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: r.status === "Current" ? "#C8102E" : "#77736D",
                      border: `1px solid ${r.status === "Current" ? "rgba(200,16,46,0.3)" : "rgba(119,115,109,0.2)"}`,
                      borderRadius: 4, padding: "3px 8px",
                    }}>
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Right: Portrait */}
        <div>
          <FadeIn delay={0.1} direction="left">
            <div style={{ position: "sticky", top: 80 }}>
              <PhotoSlot src="/images/pic1.jpg" alt="Swarnendu" aspectRatio="4/5" />

              {/* Story photos below */}
              <div className="story-grid" style={{ marginTop: "clamp(10px,1.5vw,16px)" }}>
                <PhotoSlot src="/images/pic2.jpg" alt="Moment" aspectRatio="1/1" />
                <PhotoSlot src="/images/pic3.jpg" alt="Moment" aspectRatio="1/1" />
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
