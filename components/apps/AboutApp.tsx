"use client";

import { useState, type ReactNode } from "react";
import { SUBJECT } from "@/data/portfolioData";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div style={{
      fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
      textTransform: "uppercase", color: "rgba(59,130,246,0.7)",
      marginBottom: 16,
    }}>
      {children}
    </div>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span style={{
      fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
      color: "rgba(255,255,255,0.4)",
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 4, padding: "3px 8px",
    }}>
      {label}
    </span>
  );
}

function PhotoSlot({
  src, alt, aspectRatio = "4/5",
}: {
  src: string; alt: string; aspectRatio?: string;
}) {
  const [exists, setExists] = useState(true);
  return (
    <div style={{
      aspectRatio, background: "rgba(22,22,28,0.9)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 10, overflow: "hidden",
      position: "relative", flexShrink: 0,
    }}>
      {exists ? (
        <img
          src={src}
          alt={alt}
          onError={() => setExists(false)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div style={{
          width: "100%", height: "100%",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexDirection: "column", gap: 8,
        }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5"/>
            <circle cx="8.5" cy="8.5" r="1.5" fill="rgba(255,255,255,0.1)"/>
            <path d="M3 15l5-5 4 4 3-3 6 6" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: MONO, fontSize: 7, color: "rgba(255,255,255,0.12)", letterSpacing: "0.2em" }}>
            {alt.toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
}

export function AboutApp() {
  return (
    <div style={{ padding: "clamp(24px,3.5vw,52px)", maxWidth: 940, margin: "0 auto" }}>

      {/* ── Hero block ── */}
      <section style={{
        display: "flex", gap: "clamp(20px,3vw,44px)", alignItems: "flex-start",
        flexWrap: "wrap", marginBottom: "clamp(2.5rem,4vh,4rem)",
      }}>
        {/* Photo 1 — primary portrait */}
        <div style={{ width: "clamp(130px,16vw,180px)", flexShrink: 0 }}>
          <PhotoSlot src="/images/pic1.jpg" alt="Swarnendu" aspectRatio="4/5" />
        </div>

        {/* Bio */}
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
            textTransform: "uppercase", color: "rgba(59,130,246,0.7)",
            marginBottom: 10,
          }}>
            Subject Profile
          </div>

          <h1 style={{
            fontFamily: DISPLAY, fontWeight: 800,
            fontSize: "clamp(1.4rem,2.8vw,2.2rem)",
            letterSpacing: "-0.03em", color: "#F5F5F7",
            marginBottom: 4, lineHeight: 1.1,
          }}>
            Swarnendu Banerjee
          </h1>

          <p style={{
            fontFamily: BODY, fontSize: "clamp(0.78rem,1vw,0.9rem)",
            color: "#8E8E98", marginBottom: 18, letterSpacing: "-0.01em",
          }}>
            AI Systems & Distributed Infrastructure Engineer&nbsp;·&nbsp;{SUBJECT.base}
          </p>

          {/* Meta pills */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
            {["B.E. IT", "Jadavpur University", "CGPA 9.0 / 10"].map(l => (
              <span key={l} style={{
                fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
                color: l === "CGPA 9.0 / 10" ? "rgba(16,185,129,0.85)" : "rgba(255,255,255,0.45)",
                background: l === "CGPA 9.0 / 10" ? "rgba(16,185,129,0.08)" : "rgba(255,255,255,0.05)",
                border: `1px solid ${l === "CGPA 9.0 / 10" ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 4, padding: "3px 8px",
              }}>{l}</span>
            ))}
          </div>

          {SUBJECT.bio.map((p, i) => (
            <p key={i} style={{
              fontFamily: BODY, fontSize: "clamp(0.8rem,1.05vw,0.92rem)",
              color: "rgba(245,245,247,0.6)", lineHeight: 1.72, marginBottom: 12,
            }}>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* ── Story photos ── */}
      <section style={{
        display: "flex", gap: "clamp(14px,2vw,24px)",
        flexWrap: "wrap", marginBottom: "clamp(2.5rem,4vh,4rem)",
      }}>
        <div style={{ flex: "1 1 220px" }}>
          <PhotoSlot src="/images/pic2.jpg" alt="Moment 2" aspectRatio="16/10" />
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <PhotoSlot src="/images/pic3.jpg" alt="Moment 3" aspectRatio="16/10" />
        </div>
      </section>

      {/* ── Education ── */}
      <section style={{ marginBottom: "clamp(2.5rem,4vh,4rem)" }}>
        <SectionLabel>Education</SectionLabel>
        <div style={{
          background: "rgba(22,22,28,0.72)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 12, padding: "clamp(16px,2vw,24px)",
        }}>
          <div style={{
            display: "flex", justifyContent: "space-between",
            flexWrap: "wrap", gap: 10, marginBottom: 14,
          }}>
            <div>
              <div style={{
                fontFamily: DISPLAY, fontWeight: 700,
                fontSize: "clamp(0.9rem,1.4vw,1.1rem)",
                color: "#F5F5F7",
              }}>
                {SUBJECT.education.degree}
              </div>
              <div style={{
                fontFamily: BODY, fontSize: 13,
                color: "#8E8E98", marginTop: 3,
              }}>
                {SUBJECT.education.institution}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontFamily: MONO, fontSize: 11, color: "#10B981", fontWeight: 600 }}>
                {SUBJECT.education.cgpa}
              </div>
              <div style={{ fontFamily: MONO, fontSize: 9, color: "rgba(255,255,255,0.3)", marginTop: 3 }}>
                {SUBJECT.education.period}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
            {SUBJECT.education.coursework.map(c => <Tag key={c} label={c} />)}
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section style={{ paddingBottom: "clamp(2rem,4vh,3rem)" }}>
        <SectionLabel>Positions of Responsibility</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SUBJECT.leadership.map((r, i) => (
            <div key={i} style={{
              display: "flex", justifyContent: "space-between",
              alignItems: "center", flexWrap: "wrap", gap: 10,
              background: "rgba(22,22,28,0.72)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 10,
              padding: "clamp(12px,1.5vw,16px)",
            }}>
              <div>
                <div style={{
                  fontFamily: BODY, fontWeight: 500,
                  fontSize: "clamp(0.8rem,1.05vw,0.92rem)",
                  color: "#F5F5F7",
                }}>
                  {r.role}
                </div>
                <div style={{
                  fontFamily: MONO, fontSize: 9,
                  color: "#8E8E98", marginTop: 4,
                }}>
                  {r.org}
                </div>
              </div>
              <span style={{
                fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: r.status === "Current" ? "#10B981" : "rgba(255,255,255,0.3)",
                border: `1px solid ${r.status === "Current" ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 4, padding: "3px 8px",
              }}>
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
