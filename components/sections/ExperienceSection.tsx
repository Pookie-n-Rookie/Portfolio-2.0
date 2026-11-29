"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FIELD_OPS } from "@/data/portfolioData";
import { ChevronDown, ChevronUp } from "lucide-react";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const BODY    = `var(--font-space, 'Space Grotesk', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ImpactPill({ label }: { label: string }) {
  return (
    <span style={{
      fontFamily: MONO,
      fontSize: "clamp(7px,0.85vw,9px)",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: "rgba(200,16,46,0.9)",
      background: "rgba(200,16,46,0.08)",
      border: "1px solid rgba(200,16,46,0.2)",
      borderRadius: 4,
      padding: "4px 10px",
    }}>
      {label}
    </span>
  );
}

export function ExperienceSection() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>(
    Object.fromEntries(FIELD_OPS.map(op => [op.id, true]))
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#171717",
      padding: "clamp(60px,8vh,100px) clamp(28px,5vw,72px) clamp(60px,8vh,100px)",
      position: "relative",
    }}>
      {/* Ambient crimson glow */}
      <div style={{
        position: "absolute",
        top: 0, left: "-20%",
        width: "60%", height: "50%",
        background: "radial-gradient(ellipse at top left, rgba(200,16,46,0.06) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      {/* Section heading */}
      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(200,16,46,0.6)", marginBottom: 14,
        }}>
          02 — Time Dimension
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(2.4rem,5.5vw,6.5rem)",
          letterSpacing: "-0.045em", color: "#F0EEE6",
          lineHeight: 1, maxWidth: "16ch",
          marginBottom: "clamp(3rem,6vh,5.5rem)",
        }}>
          TIME BUILDS EXPERIENCE.
        </h2>
      </FadeIn>

      {/* Timeline entries */}
      <div style={{ position: "relative", maxWidth: 820 }}>
        {/* Rail */}
        <div style={{
          position: "absolute",
          left: 15, top: 8,
          width: 1, height: "calc(100% - 8px)",
          background: "linear-gradient(to bottom, rgba(200,16,46,0.5), rgba(200,16,46,0.08))",
          pointerEvents: "none",
        }} />

        {FIELD_OPS.map((op, i) => {
          const open = expanded[op.id] ?? true;
          return (
            <FadeIn key={op.id} delay={i * 0.1}>
              <div style={{
                display: "flex",
                gap: "clamp(20px,3vw,36px)",
                marginBottom: i < FIELD_OPS.length - 1 ? "clamp(2.5rem,5vh,4.5rem)" : 0,
              }}>
                {/* Timeline node */}
                <div style={{
                  display: "flex", flexDirection: "column",
                  alignItems: "center", width: 32, flexShrink: 0,
                }}>
                  <div style={{
                    width: 12, height: 12, borderRadius: "50%",
                    background: "#C8102E",
                    boxShadow: "0 0 18px rgba(200,16,46,0.6)",
                    marginTop: 8, flexShrink: 0, zIndex: 1,
                  }} />
                </div>

                {/* Card */}
                <div style={{
                  flex: 1,
                  background: "rgba(240,238,230,0.04)",
                  border: "1px solid rgba(240,238,230,0.07)",
                  borderRadius: 12,
                  overflow: "hidden",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,16,46,0.2)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,238,230,0.07)"; }}
                >
                  {/* Header toggle */}
                  <button
                    onClick={() => setExpanded(prev => ({ ...prev, [op.id]: !prev[op.id] }))}
                    style={{
                      width: "100%", textAlign: "left",
                      background: "transparent", border: "none", cursor: "pointer",
                      padding: "clamp(16px,2vw,22px)",
                      display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)", letterSpacing: "0.14em",
                        color: "rgba(200,16,46,0.7)", marginBottom: 6,
                      }}>
                        {op.period}&nbsp;·&nbsp;{op.location}
                      </div>
                      <div style={{
                        fontFamily: DISPLAY, fontWeight: 800,
                        fontSize: "clamp(1rem,1.8vw,1.5rem)",
                        letterSpacing: "-0.025em", color: "#F0EEE6",
                        marginBottom: 4,
                      }}>
                        {op.role}
                      </div>
                      <div style={{ fontFamily: BODY, fontSize: 13, color: "rgba(240,238,230,0.45)" }}>
                        {op.company}&nbsp;·&nbsp;{op.division}
                      </div>
                    </div>
                    <div style={{ color: "rgba(240,238,230,0.3)", marginTop: 4, flexShrink: 0 }}>
                      {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </button>

                  {/* Expandable body */}
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        style={{ overflow: "hidden" }}
                      >
                        <div style={{
                          padding: "0 clamp(16px,2vw,22px) clamp(16px,2vw,22px)",
                          borderTop: "1px solid rgba(240,238,230,0.055)",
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
                            display: "flex", flexDirection: "column", gap: 10,
                            marginBottom: "clamp(14px,2vw,20px)",
                          }}>
                            {op.points.map((pt, j) => (
                              <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                                <span style={{
                                  width: 4, height: 4, borderRadius: "50%",
                                  background: "rgba(200,16,46,0.5)",
                                  marginTop: "0.6em", flexShrink: 0,
                                }} />
                                <span style={{
                                  fontFamily: BODY,
                                  fontSize: "clamp(0.8rem,1vw,0.9rem)",
                                  color: "rgba(240,238,230,0.58)",
                                  lineHeight: 1.72,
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
                                color: "rgba(240,238,230,0.3)",
                                background: "rgba(240,238,230,0.04)",
                                border: "1px solid rgba(240,238,230,0.07)",
                                borderRadius: 4, padding: "3px 8px",
                              }}>
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </div>
  );
}
