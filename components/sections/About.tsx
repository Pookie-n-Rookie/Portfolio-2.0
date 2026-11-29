"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const ANTON   = "var(--font-anton, 'Anton', sans-serif)";
const JAKARTA = "var(--font-jakarta, 'Plus Jakarta Sans', sans-serif)";
const MONO    = "var(--font-mono, 'JetBrains Mono', monospace)";

const BIO_WORDS = "Information Technology undergraduate at Jadavpur University. Builds autonomous incident-response agents, multi-agent AI systems, and production-grade distributed infrastructure. Worked on AI-driven orchestration at PayPal (FDNL Comms / UNP division) and multi-agent RAG research at Jadavpur University. Interested in AIOps, Agentic Systems, and Systems Design.".split(" ");

function WordReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ display: "inline-block", marginRight: "0.28em" }}
    >
      {text}
    </motion.span>
  );
}

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        background: "#050505",
        padding: "clamp(72px, 10vh, 120px) clamp(20px, 6vw, 80px) clamp(72px, 10vh, 120px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Massive /ABOUT heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: ANTON,
          fontSize: "clamp(72px, 16vw, 220px)",
          color: "#FFFFFF",
          lineHeight: 0.88,
          letterSpacing: "-0.02em",
          marginBottom: "clamp(48px, 8vh, 96px)",
        }}
      >
        /ABOUT
      </motion.h2>

      {/* 2-column content */}
      <div className="about-grid" style={{
        display: "grid",
        gridTemplateColumns: "35% 65%",
        gap: "clamp(32px, 5vw, 72px)",
        alignItems: "flex-start",
      }}>
        {/* Left: diagonal arrow */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
          }}
        >
          <span style={{
            fontFamily: ANTON,
            fontSize: "clamp(80px, 14vw, 200px)",
            color: "#1A1A1A",
            lineHeight: 1,
            userSelect: "none",
          }}>
            ↗
          </span>
        </motion.div>

        {/* Right: bio text */}
        <div>
          <p style={{
            fontFamily: JAKARTA,
            fontSize: "clamp(1.1rem, 1.6vw, 1.4rem)",
            color: "#FFFFFF",
            lineHeight: 1.8,
            fontWeight: 400,
            marginBottom: "clamp(24px, 4vh, 48px)",
          }}>
            {BIO_WORDS.map((word, i) => (
              <WordReveal key={i} text={word} delay={0.3 + i * 0.018} />
            ))}
          </p>

          {/* Education + stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(16px, 2.5vw, 32px)",
              marginBottom: "clamp(32px, 5vh, 56px)",
            }}
          >
            {[
              { label: "CGPA", value: "9.0 / 10" },
              { label: "LeetCode", value: "2202★" },
              { label: "Problems Solved", value: "1000+" },
              { label: "Daily Alerts Triaged", value: "1000+" },
            ].map(item => (
              <div key={item.label} style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "clamp(10px, 1.5vh, 16px)",
              }}>
                <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: 6 }}>
                  {item.label}
                </div>
                <div style={{ fontFamily: ANTON, fontSize: "clamp(1.4rem, 2.5vw, 2rem)", color: "#FFFFFF", letterSpacing: "-0.02em" }}>
                  {item.value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom status line */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.7 }}
        style={{
          borderTop: "1px solid rgba(255,255,255,0.08)",
          paddingTop: "clamp(16px, 2.5vh, 24px)",
          marginTop: "clamp(32px, 5vh, 56px)",
        }}
      >
        <span style={{
          fontFamily: MONO,
          fontSize: 10,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.3)",
        }}>
          B.E. IT @ JADAVPUR UNIVERSITY · EX-SWE INTERN AT PAYPAL · KOLKATA, INDIA
        </span>
      </motion.div>

      <style>{`
        @media (max-width: 767px) {
          #about .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
