"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ARSENAL } from "@/data/portfolioData";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const BODY    = `var(--font-space, 'Space Grotesk', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;

const CATEGORY_COLORS: Record<string, { accent: string; bg: string; border: string }> = {
  "Agentic AI":        { accent: "#C8102E", bg: "rgba(200,16,46,0.06)",   border: "rgba(200,16,46,0.18)" },
  "Languages":         { accent: "#171717", bg: "rgba(23,23,23,0.06)",    border: "rgba(23,23,23,0.15)" },
  "ML / Statistics":   { accent: "#77736D", bg: "rgba(119,115,109,0.07)", border: "rgba(119,115,109,0.2)" },
  "Databases":         { accent: "#6B4B2B", bg: "rgba(107,75,43,0.06)",   border: "rgba(107,75,43,0.18)" },
  "Frameworks & APIs": { accent: "#1A5C3A", bg: "rgba(26,92,58,0.06)",    border: "rgba(26,92,58,0.18)" },
  "Systems & Infra":   { accent: "#1A3A5C", bg: "rgba(26,58,92,0.06)",    border: "rgba(26,58,92,0.18)" },
};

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

function SkillCluster({ cat, index }: { cat: (typeof ARSENAL.skills)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const colors = CATEGORY_COLORS[cat.category] ?? { accent: "#77736D", bg: "rgba(119,115,109,0.06)", border: "rgba(119,115,109,0.18)" };

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      style={{
        background: hovered ? colors.bg : "rgba(232,229,220,0.4)",
        border: `1px solid ${hovered ? colors.border : "rgba(200,16,46,0.08)"}`,
        borderRadius: 12,
        padding: "clamp(16px,2vw,22px)",
        transition: "background 0.25s, border-color 0.25s",
      }}
    >
      {/* Category header */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        {/* Connector dot */}
        <div style={{
          width: 7, height: 7, borderRadius: "50%",
          background: hovered ? colors.accent : "rgba(200,16,46,0.3)",
          flexShrink: 0,
          transition: "background 0.25s",
          boxShadow: hovered ? `0 0 8px ${colors.accent}66` : "none",
        }} />
        <div style={{
          fontFamily: MONO,
          fontSize: "clamp(7px,0.9vw,9px)",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: hovered ? colors.accent : "#77736D",
          transition: "color 0.25s",
        }}>
          {cat.category}
        </div>
      </div>

      {/* Skill items */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {cat.items.map((item, j) => (
          <motion.span
            key={item}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.06 + j * 0.04 }}
            style={{
              fontFamily: BODY,
              fontSize: "clamp(0.74rem,0.9vw,0.86rem)",
              fontWeight: 500,
              color: hovered ? colors.accent : "rgba(23,23,23,0.72)",
              background: hovered ? `${colors.bg}` : "rgba(255,255,255,0.5)",
              border: `1px solid ${hovered ? colors.border : "rgba(200,16,46,0.07)"}`,
              borderRadius: 5,
              padding: "5px 10px",
              transition: "all 0.25s",
            }}
          >
            {item}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#F0EEE6",
      padding: "clamp(60px,8vh,100px) clamp(28px,5vw,72px) clamp(60px,8vh,100px)",
    }}>
      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(200,16,46,0.6)", marginBottom: 14,
        }}>
          03 — Intelligence
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(2.4rem,5.5vw,6.5rem)",
          letterSpacing: "-0.045em", color: "#C8102E",
          lineHeight: 1, maxWidth: "16ch",
          marginBottom: "clamp(2.5rem,5vh,4.5rem)",
        }}>
          A NETWORK OF IDEAS.
        </h2>
      </FadeIn>

      {/* Network description */}
      <FadeIn delay={0.08}>
        <p style={{
          fontFamily: BODY,
          fontSize: "clamp(0.9rem,1.1vw,1.05rem)",
          color: "rgba(23,23,23,0.55)",
          lineHeight: 1.7,
          maxWidth: "52ch",
          marginBottom: "clamp(2rem,4vh,3.5rem)",
        }}>
          A connected system of capabilities built across intelligent agents, infrastructure, and data —
          each category reinforcing the others.
        </p>
      </FadeIn>

      {/* Skills grid */}
      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: clamp(10px,1.8vw,18px);
          max-width: 980px;
        }
        @media (max-width: 1023px) { .skills-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 639px)  { .skills-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="skills-grid" style={{ paddingBottom: "clamp(2rem,4vh,3rem)" }}>
        {ARSENAL.skills.map((cat, i) => (
          <FadeIn key={cat.category} delay={0.06 + i * 0.07}>
            <SkillCluster cat={cat} index={i} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
