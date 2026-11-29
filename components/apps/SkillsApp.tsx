"use client";

import { ARSENAL } from "@/data/portfolioData";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;

const CATEGORY_ACCENTS: Record<string, string> = {
  "Agentic AI":       "#3B82F6",
  "Languages":        "#8B5CF6",
  "ML / Statistics":  "#10B981",
  "Databases":        "#F59E0B",
  "Frameworks & APIs":"#EC4899",
  "Systems & Infra":  "#06B6D4",
};

export function SkillsApp() {
  return (
    <div style={{ padding: "clamp(24px,3.5vw,52px)", maxWidth: 940, margin: "0 auto" }}>

      {/* ── Technical Arsenal ── */}
      <section style={{ marginBottom: "clamp(2.5rem,5vh,4rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(16,185,129,0.8)",
          marginBottom: 10,
        }}>
          Technical Arsenal
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(1.2rem,2.2vw,1.8rem)",
          letterSpacing: "-0.03em", color: "#F5F5F7",
          marginBottom: "clamp(1.5rem,3vh,2.5rem)",
        }}>
          Skills
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {ARSENAL.skills.map(cat => {
            const accent = CATEGORY_ACCENTS[cat.category] ?? "#8E8E98";
            return (
              <div key={cat.category} style={{
                background: "rgba(22,22,28,0.72)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 10,
                padding: "clamp(12px,1.5vw,18px)",
              }}>
                <div style={{
                  fontFamily: MONO, fontSize: 7, letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: accent,
                  marginBottom: 10,
                }}>
                  {cat.category}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {cat.items.map(item => (
                    <span key={item} style={{
                      fontFamily: BODY, fontSize: "clamp(0.74rem,0.9vw,0.84rem)",
                      fontWeight: 500,
                      color: "rgba(245,245,247,0.68)",
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: 5, padding: "5px 10px",
                    }}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Achievements ── */}
      <section style={{ paddingBottom: "clamp(2rem,4vh,3rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(245,158,11,0.8)",
          marginBottom: 10,
        }}>
          Milestones & Honors
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(1.2rem,2.2vw,1.8rem)",
          letterSpacing: "-0.03em", color: "#F5F5F7",
          marginBottom: "clamp(1.5rem,3vh,2.5rem)",
        }}>
          Achievements
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ARSENAL.achievements.map((ach, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 14,
              background: "rgba(22,22,28,0.72)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 10,
              padding: "clamp(12px,1.5vw,18px)",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; }}
            >
              {/* Stamp badge */}
              <div style={{
                flexShrink: 0,
                width: "clamp(44px,5vw,58px)",
                height: "clamp(44px,5vw,58px)",
                background: "rgba(245,158,11,0.07)",
                border: "1px solid rgba(245,158,11,0.2)",
                borderRadius: 8,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{
                  fontFamily: MONO, fontSize: "clamp(6px,0.8vw,9px)",
                  fontWeight: 700, letterSpacing: "0.06em",
                  color: "rgba(245,158,11,0.8)",
                  textAlign: "center", lineHeight: 1.3,
                }}>
                  {ach.stamp}
                </span>
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: BODY, fontWeight: 600,
                  fontSize: "clamp(0.8rem,1.05vw,0.92rem)",
                  color: "#F5F5F7", marginBottom: 4,
                }}>
                  {ach.title}
                </div>
                <div style={{
                  fontFamily: BODY, fontSize: "clamp(0.74rem,0.9vw,0.82rem)",
                  color: "#8E8E98", lineHeight: 1.5,
                }}>
                  {ach.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
