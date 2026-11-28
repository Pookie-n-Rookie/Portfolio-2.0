"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";

const SKILL_CATEGORIES = [
  {
    id: "agentic-ai",
    label: "Agentic AI & AIOps",
    skills: ["Agent Orchestration", "Multi-Agent Systems", "MCP", "Tool Calling", "Claude Code"],
  },
  {
    id: "languages",
    label: "Programming Languages",
    skills: ["C", "C++", "Python", "Java", "SQL", "TypeScript"],
  },
  {
    id: "ml-stats",
    label: "ML & Statistics",
    skills: ["Statistical Modeling", "Model Evaluation", "Model Optimization", "TensorFlow", "Experiment Tracking"],
  },
  {
    id: "databases",
    label: "Databases & Vector Search",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "FAISS", "ChromaDB"],
  },
  {
    id: "frameworks",
    label: "Frameworks & APIs",
    skills: ["LangChain", "LangGraph", "CrewAI", "FastAPI", "Gemini API", "ElevenLabs", "Stability AI"],
  },
  {
    id: "systems",
    label: "Systems & Infrastructure",
    skills: ["AWS", "Docker", "Jenkins", "SonarQube", "Git", "Harness", "RabbitMQ", "WebSockets", "Datadog"],
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 0",
        borderTop: "1px solid rgba(23,23,23,0.08)",
        background: "#FFFFFF",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        {/* Header */}
        <ScrollReveal>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
            <span
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 10,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#C8102E",
              }}
            >
              02
            </span>
            <div style={{ height: 1, width: 48, background: "rgba(200,16,46,0.3)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h2
                style={{
                  fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
                  fontWeight: 800,
                  fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                  lineHeight: 1,
                  letterSpacing: "-0.025em",
                  color: "#171717",
                  margin: "0 0 16px",
                }}
              >
                Skills
              </h2>
              <div style={{ width: 40, height: 3, background: "#C8102E" }} />
            </div>
            <p
              style={{
                fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                fontSize: 14,
                color: "#77736D",
                maxWidth: 360,
                lineHeight: 1.7,
                marginBottom: 3,
              }}
            >
              Technologies and tools I work with across software engineering, AI and infrastructure.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
            background: "rgba(23,23,23,0.08)",
            border: "1px solid rgba(23,23,23,0.08)",
            marginTop: "clamp(3rem, 5vw, 5rem)",
          }}
          className="skills-grid"
        >
          {SKILL_CATEGORIES.map((category, i) => (
            <ScrollReveal key={category.id} delay={i * 0.05}>
              <div
                style={{
                  background: "#FFFFFF",
                  padding: "32px 28px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "#F0EEE6"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "#FFFFFF"; }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-mono, monospace)",
                    fontSize: 9,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "#C8102E",
                    marginBottom: 20,
                    display: "block",
                  }}
                >
                  {category.label}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {category.skills.map(skill => (
                    <span
                      key={skill}
                      style={{
                        fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                        fontSize: 12,
                        fontWeight: 500,
                        color: "#171717",
                        border: "1px solid rgba(23,23,23,0.12)",
                        padding: "5px 12px",
                        background: "transparent",
                        transition: "border-color 0.2s, color 0.2s",
                        cursor: "default",
                      }}
                      onMouseEnter={e => {
                        const s = e.currentTarget as HTMLSpanElement;
                        s.style.borderColor = "rgba(200,16,46,0.4)";
                        s.style.color = "#C8102E";
                      }}
                      onMouseLeave={e => {
                        const s = e.currentTarget as HTMLSpanElement;
                        s.style.borderColor = "rgba(23,23,23,0.12)";
                        s.style.color = "#171717";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 639px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
