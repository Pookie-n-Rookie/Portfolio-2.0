"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string | null;
  isEmpty?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "BUYCEPS",
    category: "Agentic AI · Recommendation Systems",
    description: "Multi-agent visual product recommendation system combining conversational interaction, voice-query transcription and retrieval-based recommendations. Improved search speed by 35% through iterative testing and tuning.",
    tags: ["Next.js", "Python", "CrewAI", "FastAPI", "FAISS", "Whisper", "LLaMA 4"],
    githubUrl: "#",
    demoUrl: null,
  },
  {
    id: 2,
    title: "AuraSync",
    category: "AI · Full-Stack · Event-Driven Systems",
    description: "AI-powered coaching platform with event-driven architecture, real-time communication via WebSockets and RabbitMQ, and intelligent coaching powered by Google Gemini. Reduced messaging latency by 45%.",
    tags: ["TypeScript", "WebSockets", "RabbitMQ", "Google Gemini"],
    githubUrl: "#",
    demoUrl: null,
  },
  { id: 3, title: "", category: "", description: "", tags: [], githubUrl: "#", demoUrl: null, isEmpty: true },
  { id: 4, title: "", category: "", description: "", tags: [], githubUrl: "#", demoUrl: null, isEmpty: true },
  { id: 5, title: "", category: "", description: "", tags: [], githubUrl: "#", demoUrl: null, isEmpty: true },
  { id: 6, title: "", category: "", description: "", tags: [], githubUrl: "#", demoUrl: null, isEmpty: true },
];

function EmptyCard({ index }: { index: number }) {
  return (
    <ScrollReveal delay={index * 0.06}>
      <article
        style={{
          display: "flex",
          flexDirection: "column",
          border: "1px dashed rgba(23,23,23,0.1)",
          background: "transparent",
          overflow: "hidden",
          height: "100%",
          minHeight: 260,
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          padding: 24,
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 700,
            color: "rgba(23,23,23,0.06)",
            lineHeight: 1,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <p
          style={{
            fontFamily: "var(--font-mono, monospace)",
            fontSize: 9,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(23,23,23,0.2)",
            margin: 0,
          }}
        >
          Coming Soon
        </p>
      </article>
    </ScrollReveal>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <ScrollReveal delay={index * 0.06}>
      <article
        style={{
          display: "flex",
          flexDirection: "column",
          border: "1px solid rgba(23,23,23,0.1)",
          background: "#FFFFFF",
          overflow: "hidden",
          height: "100%",
          transition: "transform 0.3s, border-color 0.3s, box-shadow 0.3s",
          cursor: "default",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.transform = "translateY(-4px)";
          el.style.borderColor = "rgba(200,16,46,0.25)";
          el.style.boxShadow = "0 12px 40px rgba(23,23,23,0.08)";
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.transform = "translateY(0)";
          el.style.borderColor = "rgba(23,23,23,0.1)";
          el.style.boxShadow = "none";
        }}
      >
        {/* Image placeholder */}
        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 10",
            background: "#F0EEE6",
            borderBottom: "1px solid rgba(23,23,23,0.08)",
            flexShrink: 0,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ position: "absolute", top: 10, left: 10, width: 12, height: 12, borderTop: "1px solid rgba(23,23,23,0.15)", borderLeft: "1px solid rgba(23,23,23,0.15)" }} />
          <div style={{ position: "absolute", top: 10, right: 10, width: 12, height: 12, borderTop: "1px solid rgba(23,23,23,0.15)", borderRight: "1px solid rgba(23,23,23,0.15)" }} />
          <div style={{ position: "absolute", bottom: 10, left: 10, width: 12, height: 12, borderBottom: "1px solid rgba(23,23,23,0.15)", borderLeft: "1px solid rgba(23,23,23,0.15)" }} />
          <div style={{ position: "absolute", bottom: 10, right: 10, width: 12, height: 12, borderBottom: "1px solid rgba(23,23,23,0.15)", borderRight: "1px solid rgba(23,23,23,0.15)" }} />

          <div style={{ textAlign: "center" }}>
            <div style={{ width: 32, height: 24, background: "rgba(23,23,23,0.07)", margin: "0 auto 8px", borderRadius: 2 }} />
            <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(23,23,23,0.2)", margin: 0 }}>
              Screenshot
            </p>
          </div>

          <span style={{ position: "absolute", bottom: 10, right: 12, fontFamily: "var(--font-mono, monospace)", fontSize: 9, color: "rgba(23,23,23,0.15)" }}>
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        {/* Body */}
        <div style={{ padding: "24px", display: "flex", flexDirection: "column", flex: 1 }}>
          {/* Category */}
          <p
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 9,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#C8102E",
              margin: "0 0 10px",
              opacity: 0.8,
            }}
          >
            {project.category}
          </p>

          {/* Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
            {project.tags.map(tag => (
              <span
                key={tag}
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
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontWeight: 700,
              fontSize: 16,
              color: "#171717",
              margin: "0 0 10px",
              lineHeight: 1.3,
            }}
          >
            {project.title}
          </h3>

          {/* Description */}
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: 13,
              color: "#77736D",
              lineHeight: 1.75,
              flex: 1,
              margin: "0 0 20px",
            }}
          >
            {project.description}
          </p>

          {/* Links */}
          <div style={{ display: "flex", alignItems: "center", gap: 20, paddingTop: 16, borderTop: "1px solid rgba(23,23,23,0.08)" }}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 10,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#77736D",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#171717"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#77736D"; }}
            >
              <GitHubIcon size={12} />
              Source
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#C8102E",
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "0.7"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = "1"; }}
              >
                <ExternalLink size={12} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "clamp(5rem, 10vw, 9rem) 0",
        borderTop: "1px solid rgba(23,23,23,0.08)",
        background: "#F0EEE6",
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
              03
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
                Projects
              </h2>
              <div style={{ width: 40, height: 3, background: "#C8102E" }} />
            </div>
            <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: "#77736D", maxWidth: 340, lineHeight: 1.7, marginBottom: 3 }}>
              A selection of things I&apos;ve built. Each represents a problem worth solving.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 16,
            marginTop: "clamp(3rem, 5vw, 5rem)",
          }}
          className="projects-grid"
        >
          {PROJECTS.map((project, i) =>
            project.isEmpty
              ? <EmptyCard key={project.id} index={i} />
              : <ProjectCard key={project.id} project={project} index={i} />
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 639px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
