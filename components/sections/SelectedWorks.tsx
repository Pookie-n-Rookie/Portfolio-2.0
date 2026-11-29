"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ExternalLink, GitFork } from "lucide-react";

const ANTON   = "var(--font-anton, 'Anton', sans-serif)";
const JAKARTA = "var(--font-jakarta, 'Plus Jakarta Sans', sans-serif)";
const MONO    = "var(--font-mono, 'JetBrains Mono', monospace)";

const WORKS = [
  {
    id: "paypal-mcp",
    index: "01",
    title: "PAYPAL MCP",
    category: "Agentic AI & Distributed Systems",
    year: "2026",
    metric: "−75% MTTR",
    metricDetail: "Under 6 mins",
    summary: "AI-driven incident orchestration framework using Model Context Protocol, integrating Slack, PAL, Datadog, and ELMO — triaging 1,000+ daily production alerts.",
    stack: ["MCP", "Claude Code", "Datadog", "Python", "Statistical Modeling"],
    github: null,
    demo: null,
  },
  {
    id: "aurasync",
    index: "02",
    title: "AURASYNC",
    category: "Event-Driven & Gemini",
    year: "2026",
    metric: "−45% LATENCY",
    metricDetail: "Messaging pipeline",
    summary: "Full-stack event-driven platform with WebSockets and RabbitMQ. AI coaching system powered by Google Gemini with optimized retrieval pipelines.",
    stack: ["TypeScript", "WebSockets", "RabbitMQ", "Google Gemini"],
    github: "https://github.com/Pookie-n-Rookie/hacktropica-Stackedup",
    demo: null,
  },
  {
    id: "buyceps",
    index: "03",
    title: "BUYCEPS",
    category: "Multimodal CrewAI",
    year: "2025",
    metric: "+35% SEARCH",
    metricDetail: "Retrieval speed",
    summary: "Multi-agent visual product recommendation system with Whisper voice transcription and LLAMA 4 Maverick + FAISS-based retrieval.",
    stack: ["CrewAI", "FastAPI", "FAISS", "Whisper", "LLaMA 4"],
    github: null,
    demo: null,
  },
  {
    id: "ju-rag",
    index: "04",
    title: "JU MULTI-AGENT RAG",
    category: "Research & Evaluation",
    year: "2025",
    metric: "−40% LATENCY",
    metricDetail: "End-to-end pipeline",
    summary: "Co-developed a multi-agent RAG framework using CrewAI & Tavily. Engineered semantic web-retrieval pipeline with Trafilatura and vector search.",
    stack: ["CrewAI", "Tavily", "Trafilatura", "Vector Search", "LangChain"],
    github: null,
    demo: null,
  },
];

function ProjectRow({ work, index }: { work: typeof WORKS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderTop: "1px dashed #D4D4D4",
        paddingBottom: hovered ? "clamp(72px, 10vw, 140px)" : "clamp(12px, 1.5vw, 20px)",
        transition: "padding-bottom 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        position: "relative",
        cursor: "pointer",
      }}
    >
      {/* Top row meta */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "clamp(12px, 1.5vw, 18px) 0 0",
      }}>
        <span style={{
          fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em",
          color: "#666666", textTransform: "uppercase",
        }}>
          {work.index}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{
            fontFamily: MONO, fontSize: 10, letterSpacing: "0.1em",
            color: hovered ? "#0A0A0A" : "#666666",
            textTransform: "uppercase",
            transition: "color 0.25s",
          }}>
            {work.category}
          </span>
          <span style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em",
            color: "#888888",
          }}>
            {work.year}
          </span>
        </div>
      </div>

      {/* Title with clip-path crop */}
      <h2
        ref={titleRef}
        style={{
          fontFamily: ANTON,
          fontSize: "clamp(56px, 9.5vw, 148px)",
          color: "#0A0A0A",
          lineHeight: 0.88,
          letterSpacing: "-0.02em",
          margin: "4px 0 0",
          clipPath: hovered ? "inset(0 0 0% 0)" : "inset(0 0 44% 0)",
          transition: "clip-path 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
          userSelect: "none",
        }}
      >
        {work.title}
      </h2>

      {/* Floating preview card — appears on hover, right-side */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, x: 24, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "absolute",
              right: 0,
              bottom: "clamp(12px, 1.5vw, 20px)",
              width: "clamp(240px, 28vw, 360px)",
              background: "#0A0A0A",
              borderRadius: 12,
              padding: "clamp(16px, 2vw, 24px)",
              zIndex: 10,
            }}
          >
            {/* Metric badge */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 100,
              padding: "5px 12px",
              marginBottom: 12,
            }}>
              <span style={{
                fontFamily: ANTON,
                fontSize: "clamp(14px, 1.8vw, 20px)",
                color: "#FFFFFF",
                letterSpacing: "-0.01em",
              }}>
                {work.metric}
              </span>
              <span style={{ fontFamily: MONO, fontSize: 9, color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em" }}>
                {work.metricDetail}
              </span>
            </div>

            {/* Summary */}
            <p style={{
              fontFamily: JAKARTA,
              fontSize: "clamp(0.78rem, 0.95vw, 0.88rem)",
              color: "rgba(255,255,255,0.65)",
              lineHeight: 1.65,
              marginBottom: 14,
            }}>
              {work.summary}
            </p>

            {/* Stack pills */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 14 }}>
              {work.stack.map(s => (
                <span key={s} style={{
                  fontFamily: MONO, fontSize: 8, letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.4)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 4, padding: "2px 8px",
                }}>
                  {s}
                </span>
              ))}
            </div>

            {/* Links */}
            {work.github && (
              <a
                href={work.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 5,
                  fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
                  textTransform: "uppercase", color: "rgba(255,255,255,0.5)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 5, padding: "5px 10px",
                  textDecoration: "none",
                }}
                onClick={e => e.stopPropagation()}
              >
                <GitFork size={10} /> Source
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SelectedWorks() {
  return (
    <section
      id="projects"
      style={{
        background: "#FFFFFF",
        padding: "clamp(72px, 10vh, 120px) clamp(20px, 6vw, 80px)",
      }}
    >
      {/* Editorial header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "clamp(48px, 8vh, 96px)",
        gap: "clamp(32px, 5vw, 64px)",
      }}>
        {/* Left: editorial statement */}
        <div style={{ flex: 1, maxWidth: "55ch" }}>
          <p style={{
            fontFamily: JAKARTA,
            fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)",
            color: "#0A0A0A",
            lineHeight: 1.65,
            fontWeight: 400,
          }}>
            Swarnendu engineers resilient AI systems and distributed infrastructure—turning complex production telemetry and multi-agent workflows into measurable impact.
          </p>
        </div>

        {/* Right: magnetic CTA */}
        <div style={{ flexShrink: 0 }}>
          <MagneticButton href="#contact">
            GET<br />IN TOUCH
          </MagneticButton>
        </div>
      </div>

      {/* Section label */}
      <div style={{
        fontFamily: MONO, fontSize: 10, letterSpacing: "0.18em",
        textTransform: "uppercase", color: "#666666",
        marginBottom: "clamp(16px, 2vh, 24px)",
      }}>
        SELECTED WORKS
      </div>

      {/* Project rows */}
      <div>
        {WORKS.map((work, i) => (
          <ProjectRow key={work.id} work={work} index={i} />
        ))}
        {/* Final bottom border */}
        <div style={{ borderTop: "1px dashed #D4D4D4" }} />
      </div>

      {/* Footer link */}
      <div style={{ textAlign: "center", marginTop: "clamp(40px, 6vh, 72px)" }}>
        <a
          href="https://github.com/Pookie-n-Rookie"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: JAKARTA, fontSize: "clamp(0.9rem, 1.1vw, 1rem)",
            color: "#0A0A0A", textDecoration: "none",
            borderBottom: "1px solid #0A0A0A",
            paddingBottom: 2,
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "0.5"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
        >
          View all work →
        </a>
      </div>
    </section>
  );
}
