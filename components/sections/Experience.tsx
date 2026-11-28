"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DotGrid } from "@/components/ui/DotGrid";

interface ExperienceEntry {
  id: number;
  role: string;
  company: string;
  period: string;
  type: string;
  location: string;
  description: string[];
  tags: string[];
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 1,
    role: "Software Engineering Intern",
    company: "PayPal",
    period: "May 2026 — August 2026",
    type: "Internship",
    location: "Bengaluru, India",
    description: [
      "Architected an AI-driven incident orchestration framework using Model Context Protocol (MCP), integrating Slack, PAL, Datadog and ELMO for tool-calling.",
      "Helped triage 1,000+ daily production alerts and reduced Mean Time to Resolution (MTTR) by 75%+, bringing it below 6 minutes.",
      "Engineered parallel telemetry analysis workflows to classify incidents into Noise, Vendor Escalation and Traffic Switching.",
      "Designed a data-driven traffic allocation model using statistical conversion and delivery-success trends to optimize vendor traffic across 170+ countries.",
    ],
    tags: ["MCP", "Claude Code", "Datadog", "AI Orchestration", "Telemetry Analysis", "Statistical Modeling"],
  },
  {
    id: 2,
    role: "Research Intern",
    company: "Jadavpur University",
    period: "January 2025 — May 2025",
    type: "Research",
    location: "Kolkata, India",
    description: [
      "Co-developed a multi-agent RAG framework using CrewAI and Tavily, orchestrating autonomous retrieval agents, tool-calling and LLM-driven response synthesis.",
      "Engineered a semantic web-retrieval pipeline using Trafilatura and vector search to ingest, retrieve and ground real-time knowledge.",
      "Built a quantitative RAG evaluation framework measuring groundedness, faithfulness and context relevance. Reduced end-to-end latency by 40%.",
    ],
    tags: ["Python", "CrewAI", "Tavily", "RAG", "LLMs", "Vector Search"],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#FFFFFF",
        borderTop: "1px solid rgba(23,23,23,0.08)",
        minHeight: "clamp(600px, 110vh, 1100px)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* ── RIGHT — Photo column ── */}
      <div
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          bottom: 0,
          width: "clamp(240px, 40%, 600px)",
          zIndex: 1,
          background: "#E8E5DC",
        }}
        className="exp-photo-col"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="Swarnendu Banerjee"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            display: "block",
          }}
          onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
        />

        {/* Placeholder */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(232,229,220,0.9)",
          }}
        >
          <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(23,23,23,0.2)", margin: 0 }}>
            Photograph
          </p>
        </div>

        {/* Dot grids */}
        <div style={{ position: "absolute", top: 20, right: 16, zIndex: 2 }}>
          <DotGrid rows={5} cols={7} opacity={0.5} />
        </div>
        <div style={{ position: "absolute", bottom: 24, left: 16, zIndex: 2 }}>
          <DotGrid rows={3} cols={5} opacity={0.3} />
        </div>

        {/* Floating info box */}
        <div
          style={{
            position: "absolute",
            top: "clamp(2rem, 6vw, 5rem)",
            left: "clamp(-140px, -20%, -60px)",
            zIndex: 5,
            border: "1px solid rgba(200,16,46,0.4)",
            borderRadius: 2,
            background: "#FFFFFF",
            padding: "clamp(14px, 2vw, 20px) clamp(16px, 2vw, 22px)",
            maxWidth: "clamp(200px, 28vw, 320px)",
            boxShadow: "0 8px 32px rgba(23,23,23,0.06)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 9,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#C8102E",
              margin: "0 0 8px",
            }}
          >
            Background
          </p>
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: "clamp(11px, 1.1vw, 13px)",
              color: "#171717",
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            B.E. IT student at Jadavpur University · Previously Software Engineering Intern at PayPal, working on AI-driven incident orchestration.
          </p>
        </div>
      </div>

      {/* ── LEFT — Content ── */}
      <div
        style={{
          paddingRight: "calc(clamp(240px, 40%, 600px) + clamp(16px, 3vw, 48px))",
          paddingLeft: "clamp(24px, 4vw, 64px)",
          paddingTop: "clamp(4rem, 8vw, 7rem)",
          paddingBottom: "clamp(4rem, 8vw, 7rem)",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Section label */}
        <ScrollReveal>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#C8102E",
                fontWeight: 600,
              }}
            >
              04
            </span>
            <div style={{ height: 1, width: 40, background: "rgba(200,16,46,0.35)" }} />
          </div>
        </ScrollReveal>

        {/* Section heading */}
        <ScrollReveal delay={0.07}>
          <h2
            style={{
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(2.2rem, 5.5vw, 5rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
              color: "#C8102E",
              margin: "0 0 20px",
            }}
          >
            Industry<br />Experience
          </h2>
        </ScrollReveal>

        {/* Intro text */}
        <ScrollReveal delay={0.11}>
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
              lineHeight: 1.85,
              color: "#77736D",
              margin: "0 0 40px",
              maxWidth: 440,
            }}
          >
            Professional experience spanning AI-driven production systems at PayPal
            and multi-agent research at Jadavpur University.
          </p>
        </ScrollReveal>

        {/* Experience entries */}
        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {EXPERIENCE.map((entry, i) => (
            <ScrollReveal key={entry.id} delay={0.14 + i * 0.08}>
              <div>
                {/* Company pill + meta */}
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      border: "1px solid rgba(200,16,46,0.5)",
                      borderRadius: 20,
                      padding: "5px 18px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "#C8102E",
                        letterSpacing: "0.01em",
                      }}
                    >
                      {entry.company}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: 9,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#77736D",
                      border: "1px solid rgba(23,23,23,0.1)",
                      padding: "3px 10px",
                    }}
                  >
                    {entry.type}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: 10,
                      color: "rgba(119,115,109,0.6)",
                    }}
                  >
                    {entry.period}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: 9,
                      color: "rgba(119,115,109,0.45)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {entry.location}
                  </span>
                </div>

                {/* Role */}
                <p
                  style={{
                    fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                    fontWeight: 600,
                    fontSize: 15,
                    color: "#171717",
                    margin: "0 0 10px",
                  }}
                >
                  {entry.role}
                </p>

                {/* Description */}
                <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 12 }}>
                  {entry.description.map((point, j) => (
                    <p
                      key={j}
                      style={{
                        fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                        fontSize: "clamp(12px, 1vw, 14px)",
                        color: "#77736D",
                        lineHeight: 1.75,
                        margin: 0,
                        paddingLeft: 14,
                        borderLeft: "2px solid rgba(200,16,46,0.2)",
                      }}
                    >
                      {point}
                    </p>
                  ))}
                </div>

                {/* Tech tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {entry.tags.map(tag => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "var(--font-mono, monospace)",
                        fontSize: 9,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#77736D",
                        border: "1px solid rgba(23,23,23,0.1)",
                        padding: "3px 10px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .exp-photo-col {
            position: relative !important;
            width: 100% !important;
            height: 55vw !important;
            min-height: 220px;
          }
        }
      `}</style>
    </section>
  );
}
