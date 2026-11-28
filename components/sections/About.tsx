"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DotGrid } from "@/components/ui/DotGrid";
import { GraduationCap } from "lucide-react";

export function About() {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#F0EEE6",
        borderTop: "1px solid rgba(23,23,23,0.08)",
        minHeight: "clamp(500px, 90vh, 900px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* ── RIGHT — Photo column ── */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "clamp(260px, 42%, 640px)",
          zIndex: 1,
          background: "#E8E5DC",
        }}
        className="about-photo-col"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="Swarnendu Banerjee"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            display: "block",
          }}
          onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
        />

        {/* Placeholder */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            background: "rgba(232,229,220,0.9)",
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              border: "1px dashed rgba(23,23,23,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(23,23,23,0.07)" }} />
          </div>
          <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(23,23,23,0.2)", margin: 0 }}>
            Photograph
          </p>
        </div>

        {/* Dot grids */}
        <div style={{ position: "absolute", top: 24, right: 20, zIndex: 2 }}>
          <DotGrid rows={5} cols={8} opacity={0.5} />
        </div>
        <div style={{ position: "absolute", bottom: 32, right: 20, zIndex: 2 }}>
          <DotGrid rows={3} cols={5} opacity={0.3} />
        </div>
      </div>

      {/* ── LEFT — Content ── */}
      <div
        style={{
          paddingRight: "calc(clamp(260px, 42%, 640px) + clamp(16px, 3vw, 48px))",
          paddingLeft: "clamp(24px, 4vw, 64px)",
          paddingTop: "clamp(4rem, 8vw, 7rem)",
          paddingBottom: "clamp(4rem, 8vw, 7rem)",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Section label */}
        <ScrollReveal>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#C8102E",
                fontWeight: 600,
              }}
            >
              01
            </span>
            <div style={{ height: 1, width: 40, background: "rgba(200,16,46,0.35)" }} />
          </div>
        </ScrollReveal>

        {/* Section heading */}
        <ScrollReveal delay={0.07}>
          <h2
            style={{
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 5.5vw, 5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: "#C8102E",
              margin: "0 0 28px",
            }}
          >
            Beyond<br />the Code.
          </h2>
        </ScrollReveal>

        {/* Body text */}
        <ScrollReveal delay={0.12}>
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)",
              lineHeight: 1.85,
              color: "#77736D",
              margin: "0 0 20px",
              maxWidth: 480,
            }}
          >
            I&apos;m Swarnendu Banerjee, an Information Technology undergraduate at Jadavpur
            University, graduating in 2027. My interests revolve around Software Engineering,
            Artificial Intelligence, Agentic Systems and Infrastructure Engineering.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.16}>
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: "clamp(0.9rem, 1.1vw, 1rem)",
              lineHeight: 1.85,
              color: "#77736D",
              margin: "0 0 32px",
              maxWidth: 460,
            }}
          >
            I&apos;ve worked on AI-driven incident orchestration at PayPal and built multi-agent
            retrieval systems as a research intern at JU. I enjoy working at the intersection
            of Agentic AI, AIOps and Systems Design — turning complex technical problems into
            practical engineering solutions.
          </p>
        </ScrollReveal>

        {/* Education box */}
        <ScrollReveal delay={0.2}>
          <div
            style={{
              border: "1px solid rgba(200,16,46,0.4)",
              borderRadius: 2,
              padding: "clamp(14px, 2vw, 22px) clamp(16px, 2vw, 24px)",
              maxWidth: 440,
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  border: "1px solid rgba(200,16,46,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  marginTop: 1,
                }}
              >
                <GraduationCap size={14} color="#C8102E" />
              </div>
              <div>
                <p
                  style={{
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: 9,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#C8102E",
                    margin: "0 0 6px",
                  }}
                >
                  Education
                </p>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                    fontWeight: 600,
                    fontSize: 14,
                    color: "#171717",
                    margin: "0 0 3px",
                  }}
                >
                  B.E. in Information Technology
                </p>
                <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: "#77736D", margin: "0 0 4px" }}>
                  Jadavpur University, West Bengal, India
                </p>
                <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "rgba(119,115,109,0.6)", margin: "0 0 3px" }}>
                  October 2023 – May 2027
                </p>
                <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#C8102E", margin: 0, opacity: 0.8 }}>
                  CGPA 9.0 / 10 &nbsp;·&nbsp; up to 5th semester
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .about-photo-col {
            position: relative !important;
            width: 100% !important;
            height: 55vw !important;
            min-height: 220px;
          }
        }
      `}</style>
    </section>
  );
}
