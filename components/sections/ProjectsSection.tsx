"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { CASE_FILES } from "@/data/portfolioData";
import { ExternalLink, GitFork } from "lucide-react";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const BODY    = `var(--font-space, 'Space Grotesk', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ProjectCard({ proj, index }: { proj: typeof CASE_FILES[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const hasGithub = proj.github && proj.github !== "#";
  const hasDemo = !!proj.demo;

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28 }}
      style={{
        background: hovered ? "rgba(240,238,230,0.07)" : "rgba(240,238,230,0.04)",
        border: `1px solid ${hovered ? "rgba(200,16,46,0.25)" : "rgba(240,238,230,0.08)"}`,
        borderRadius: 14,
        padding: "clamp(18px,2.5vw,28px)",
        display: "flex", flexDirection: "column", gap: 14,
        height: "100%",
        transition: "background 0.25s, border-color 0.25s",
      }}
    >
      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{
          fontFamily: MONO, fontSize: "clamp(8px,0.9vw,10px)",
          letterSpacing: "0.18em",
          color: "rgba(200,16,46,0.7)",
          textTransform: "uppercase",
        }}>
          {proj.caseNum}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 8, color: "rgba(240,238,230,0.25)" }}>
          {proj.date}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(1rem,1.8vw,1.4rem)",
          letterSpacing: "-0.025em", color: "#F0EEE6",
          marginBottom: 4,
        }}>
          {proj.title}
        </h3>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
          color: "rgba(240,238,230,0.3)", textTransform: "uppercase",
        }}>
          {proj.category}
        </div>
      </div>

      {/* Impact stamps */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {proj.stamps.map(s => (
          <span key={s} style={{
            fontFamily: MONO, fontSize: 7, letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "rgba(200,16,46,0.9)",
            background: "rgba(200,16,46,0.08)",
            border: "1px solid rgba(200,16,46,0.2)",
            borderRadius: 4, padding: "3px 8px",
          }}>
            {s}
          </span>
        ))}
      </div>

      {/* Description */}
      <p style={{
        fontFamily: BODY,
        fontSize: "clamp(0.78rem,0.95vw,0.88rem)",
        color: "rgba(240,238,230,0.5)", lineHeight: 1.7,
        margin: 0, flex: 1,
      }}>
        {proj.description}
      </p>

      {/* Stack pills */}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {proj.stack.map(s => (
          <span key={s} style={{
            fontFamily: MONO, fontSize: 7, letterSpacing: "0.07em",
            color: "rgba(240,238,230,0.35)",
            background: "rgba(240,238,230,0.04)",
            border: "1px solid rgba(240,238,230,0.08)",
            borderRadius: 4, padding: "2px 7px",
          }}>
            {s}
          </span>
        ))}
      </div>

      {/* Links */}
      {(hasGithub || hasDemo) && (
        <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
          {hasGithub && (
            <a
              href={proj.github!}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(240,238,230,0.4)",
                border: "1px solid rgba(240,238,230,0.1)",
                borderRadius: 5, padding: "5px 10px",
                textDecoration: "none",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = "#F0EEE6";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,238,230,0.25)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = "rgba(240,238,230,0.4)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,238,230,0.1)";
              }}
            >
              <GitFork size={10} /> Source
            </a>
          )}
          {hasDemo && (
            <a
              href={proj.demo!}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(200,16,46,0.75)",
                border: "1px solid rgba(200,16,46,0.2)",
                borderRadius: 5, padding: "5px 10px",
                textDecoration: "none",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = "#F0EEE6";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,16,46,0.4)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = "rgba(200,16,46,0.75)";
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,16,46,0.2)";
              }}
            >
              <ExternalLink size={10} /> Live
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "#171717",
      padding: "clamp(60px,8vh,100px) clamp(28px,5vw,72px) clamp(60px,8vh,100px)",
      position: "relative",
    }}>
      {/* Ambient glow */}
      <div style={{
        position: "absolute",
        top: "20%", right: "-10%",
        width: "50%", height: "60%",
        background: "radial-gradient(ellipse at top right, rgba(200,16,46,0.05) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(200,16,46,0.6)", marginBottom: 14,
        }}>
          04 — Creation
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(2.4rem,5.5vw,6.5rem)",
          letterSpacing: "-0.045em", color: "#F0EEE6",
          lineHeight: 1, maxWidth: "16ch",
          marginBottom: "clamp(2.5rem,5vh,4.5rem)",
        }}>
          IDEAS BECOME SYSTEMS.
        </h2>
      </FadeIn>

      {/* Projects grid */}
      <style>{`
        .proj-grid-ft {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(12px,2vw,22px);
          max-width: 1040px;
        }
        @media (max-width: 1023px) { .proj-grid-ft { grid-template-columns: 1fr; } }
      `}</style>

      <div className="proj-grid-ft">
        {CASE_FILES.map((proj, i) => (
          <FadeIn key={proj.id} delay={0.06 + (i % 2) * 0.08 + Math.floor(i / 2) * 0.12}>
            <ProjectCard proj={proj} index={i} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
