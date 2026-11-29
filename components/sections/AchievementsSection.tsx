"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ARSENAL } from "@/data/portfolioData";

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

export function AchievementsSection() {
  return (
    <div style={{
      minHeight: "80vh",
      background: "#F0EEE6",
      padding: "clamp(60px,8vh,100px) clamp(28px,5vw,72px) clamp(60px,8vh,100px)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Oversized background text */}
      <div style={{
        position: "absolute",
        bottom: "-4%", right: "-2%",
        fontFamily: DISPLAY,
        fontWeight: 800,
        fontSize: "clamp(8rem,18vw,22rem)",
        letterSpacing: "-0.06em",
        color: "rgba(200,16,46,0.04)",
        lineHeight: 1,
        userSelect: "none",
        pointerEvents: "none",
        whiteSpace: "nowrap",
      }}>
        05
      </div>

      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(200,16,46,0.6)", marginBottom: 14,
        }}>
          05 — Milestones
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(2.4rem,5.5vw,6.5rem)",
          letterSpacing: "-0.045em", color: "#C8102E",
          lineHeight: 1, maxWidth: "16ch",
          marginBottom: "clamp(2.5rem,5vh,4.5rem)",
        }}>
          MILESTONES ALONG THE WAY.
        </h2>
      </FadeIn>

      {/* Timeline milestones */}
      <div style={{ position: "relative", maxWidth: 820 }}>
        {/* Rail */}
        <div style={{
          position: "absolute",
          left: "clamp(26px,3vw,36px)",
          top: 0, bottom: 0,
          width: 1,
          background: "linear-gradient(to bottom, rgba(200,16,46,0.4), rgba(200,16,46,0.08))",
        }} />

        {ARSENAL.achievements.map((ach, i) => (
          <FadeIn key={i} delay={0.06 + i * 0.08}>
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "clamp(20px,3vw,36px)",
              marginBottom: i < ARSENAL.achievements.length - 1 ? "clamp(1.8rem,4vh,3rem)" : 0,
            }}>
              {/* Number node */}
              <div style={{
                width: "clamp(52px,6vw,72px)",
                height: "clamp(52px,6vw,72px)",
                flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                background: "rgba(200,16,46,0.06)",
                border: "1px solid rgba(200,16,46,0.2)",
                borderRadius: "50%",
                position: "relative", zIndex: 1,
              }}>
                <span style={{
                  fontFamily: MONO,
                  fontSize: "clamp(7px,0.9vw,10px)",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "#C8102E",
                  textAlign: "center",
                  lineHeight: 1.2,
                }}>
                  {ach.stamp}
                </span>
              </div>

              {/* Content */}
              <div style={{
                flex: 1,
                paddingTop: "clamp(10px,1.2vw,16px)",
              }}>
                <div style={{
                  fontFamily: DISPLAY,
                  fontWeight: 700,
                  fontSize: "clamp(0.9rem,1.4vw,1.15rem)",
                  letterSpacing: "-0.02em",
                  color: "#171717",
                  marginBottom: 6,
                }}>
                  {ach.title}
                </div>
                <div style={{
                  fontFamily: BODY,
                  fontSize: "clamp(0.78rem,0.95vw,0.9rem)",
                  color: "#77736D",
                  lineHeight: 1.6,
                }}>
                  {ach.detail}
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
