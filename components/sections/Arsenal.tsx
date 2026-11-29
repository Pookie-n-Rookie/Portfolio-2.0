"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ARSENAL } from "@/data/portfolioData";

const ANTON   = "var(--font-anton, 'Anton', sans-serif)";
const JAKARTA = "var(--font-jakarta, 'Plus Jakarta Sans', sans-serif)";
const MONO    = "var(--font-mono, 'JetBrains Mono', monospace)";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Arsenal() {
  return (
    <section
      id="skills"
      style={{
        background: "#FFFFFF",
        padding: "clamp(72px, 10vh, 120px) clamp(20px, 6vw, 80px)",
      }}
    >
      {/* Skills */}
      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: 10, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "#666666",
          marginBottom: "clamp(32px, 5vh, 56px)",
        }}>
          Technical Arsenal
        </div>
      </FadeIn>

      <div style={{ marginBottom: "clamp(72px, 10vh, 120px)" }}>
        {ARSENAL.skills.map((cat, i) => (
          <FadeIn key={cat.category} delay={i * 0.05}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "clamp(140px, 18vw, 220px) 1fr",
              gap: "clamp(16px, 3vw, 48px)",
              alignItems: "flex-start",
              borderTop: "1px dashed #D4D4D4",
              padding: "clamp(14px, 2vh, 20px) 0",
            }}>
              <div style={{
                fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em",
                textTransform: "uppercase", color: "#666666",
                paddingTop: 2,
              }}>
                {cat.category}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px" }}>
                {cat.items.map(item => (
                  <span key={item} style={{
                    fontFamily: JAKARTA, fontWeight: 500,
                    fontSize: "clamp(0.85rem, 1vw, 0.95rem)",
                    color: "#0A0A0A",
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
        <div style={{ borderTop: "1px dashed #D4D4D4" }} />
      </div>

      {/* Achievements */}
      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: 10, letterSpacing: "0.18em",
          textTransform: "uppercase", color: "#666666",
          marginBottom: "clamp(32px, 5vh, 56px)",
        }}>
          Honors & Achievements
        </div>
      </FadeIn>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "0",
      }}>
        {ARSENAL.achievements.map((ach, i) => (
          <FadeIn key={i} delay={i * 0.06}>
            <div style={{
              borderTop: "1px dashed #D4D4D4",
              borderRight: i % 2 === 0 ? "1px dashed #D4D4D4" : "none",
              padding: "clamp(16px, 2.5vh, 24px) clamp(16px, 2.5vw, 32px)",
            }}>
              <div style={{
                fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em",
                color: "#666666", textTransform: "uppercase", marginBottom: 8,
              }}>
                {ach.stamp}
              </div>
              <div style={{
                fontFamily: JAKARTA, fontWeight: 600,
                fontSize: "clamp(0.9rem, 1.1vw, 1rem)",
                color: "#0A0A0A", marginBottom: 4,
              }}>
                {ach.title}
              </div>
              <div style={{
                fontFamily: JAKARTA, fontSize: "clamp(0.78rem, 0.9vw, 0.88rem)",
                color: "#666666", lineHeight: 1.5,
              }}>
                {ach.detail}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
      <div style={{ borderTop: "1px dashed #D4D4D4" }} />
    </section>
  );
}
