"use client";

import { useState } from "react";
import { FIELD_OPS } from "@/data/portfolioData";
import { ChevronDown, ChevronUp } from "lucide-react";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;

function ImpactPill({ label }: { label: string }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "rgba(59,130,246,0.85)",
      background: "rgba(59,130,246,0.08)",
      border: "1px solid rgba(59,130,246,0.2)",
      borderRadius: 5, padding: "5px 10px",
    }}>
      {label}
    </span>
  );
}

export function ExperienceApp() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(FIELD_OPS.map(op => [op.id, true]))
  );

  return (
    <div style={{ padding: "clamp(24px,3.5vw,52px)", maxWidth: 880, margin: "0 auto" }}>
      {/* Section header */}
      <div style={{ marginBottom: "clamp(2rem,4vh,3rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(59,130,246,0.7)",
          marginBottom: 10,
        }}>
          Field Operations
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(1.2rem,2.2vw,1.8rem)",
          letterSpacing: "-0.03em", color: "#F5F5F7",
        }}>
          Career Timeline
        </h2>
      </div>

      {/* Timeline */}
      <div style={{ position: "relative" }}>
        {/* Connecting rail */}
        <div style={{
          position: "absolute",
          left: 15, top: 10,
          width: 1,
          height: "calc(100% - 10px)",
          background: "linear-gradient(to bottom, rgba(59,130,246,0.4), rgba(59,130,246,0.05))",
          pointerEvents: "none",
        }} />

        {FIELD_OPS.map((op, i) => {
          const open = expanded[op.id] ?? true;
          return (
            <div key={op.id} style={{
              display: "flex", gap: "clamp(16px,2.5vw,28px)",
              marginBottom: i < FIELD_OPS.length - 1 ? "clamp(2.5rem,5vh,4rem)" : 0,
            }}>
              {/* Timeline node */}
              <div style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", width: 32, flexShrink: 0,
              }}>
                <div style={{
                  width: 10, height: 10, borderRadius: "50%",
                  background: "#3B82F6",
                  boxShadow: "0 0 14px rgba(59,130,246,0.5)",
                  marginTop: 6, flexShrink: 0, zIndex: 1,
                }} />
              </div>

              {/* Card */}
              <div style={{
                flex: 1,
                background: "rgba(22,22,28,0.72)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12,
                overflow: "hidden",
              }}>
                {/* Card header — always visible */}
                <button
                  onClick={() => setExpanded(prev => ({ ...prev, [op.id]: !prev[op.id] }))}
                  style={{
                    width: "100%", textAlign: "left",
                    background: "transparent", border: "none", cursor: "pointer",
                    padding: "clamp(16px,2vw,22px)",
                    display: "flex", justifyContent: "space-between",
                    alignItems: "flex-start", gap: 12,
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em",
                      color: "rgba(59,130,246,0.7)", marginBottom: 6,
                    }}>
                      {op.period}&nbsp;·&nbsp;{op.location}
                    </div>
                    <div style={{
                      fontFamily: DISPLAY, fontWeight: 800,
                      fontSize: "clamp(1rem,1.8vw,1.4rem)",
                      letterSpacing: "-0.02em", color: "#F5F5F7",
                      marginBottom: 4,
                    }}>
                      {op.role}
                    </div>
                    <div style={{
                      fontFamily: BODY, fontSize: 13,
                      color: "#8E8E98",
                    }}>
                      {op.company}&nbsp;·&nbsp;{op.division}
                    </div>
                  </div>
                  <div style={{
                    color: "rgba(255,255,255,0.3)",
                    marginTop: 4, flexShrink: 0,
                  }}>
                    {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </button>

                {/* Expandable content */}
                {open && (
                  <div style={{
                    padding: "0 clamp(16px,2vw,22px) clamp(16px,2vw,22px)",
                    borderTop: "1px solid rgba(255,255,255,0.055)",
                  }}>
                    {/* Impact pills */}
                    <div style={{
                      display: "flex", gap: 8, flexWrap: "wrap",
                      paddingTop: "clamp(14px,2vw,20px)",
                      marginBottom: "clamp(14px,2vw,20px)",
                    }}>
                      {op.stamps.map(s => <ImpactPill key={s} label={s} />)}
                    </div>

                    {/* Bullet points */}
                    <ul style={{
                      margin: 0, padding: 0, listStyle: "none",
                      display: "flex", flexDirection: "column", gap: 9,
                      marginBottom: "clamp(14px,2vw,20px)",
                    }}>
                      {op.points.map((pt, j) => (
                        <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                          <span style={{
                            width: 4, height: 4, borderRadius: "50%",
                            background: "rgba(59,130,246,0.5)",
                            marginTop: "0.55em", flexShrink: 0,
                          }} />
                          <span style={{
                            fontFamily: BODY,
                            fontSize: "clamp(0.78rem,1vw,0.88rem)",
                            color: "rgba(245,245,247,0.6)", lineHeight: 1.68,
                          }}>
                            {pt}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {op.tags.map(t => (
                        <span key={t} style={{
                          fontFamily: MONO, fontSize: 8, letterSpacing: "0.08em",
                          color: "rgba(255,255,255,0.32)",
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          borderRadius: 4, padding: "3px 8px",
                        }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
