"use client";

import { CASE_FILES } from "@/data/portfolioData";
import { ExternalLink, GitFork } from "lucide-react";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;

export function ProjectsApp() {
  return (
    <div style={{ padding: "clamp(24px,3.5vw,52px)", maxWidth: 980, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ marginBottom: "clamp(2rem,4vh,3rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(139,92,246,0.8)",
          marginBottom: 10,
        }}>
          Engineering Case Studies
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(1.2rem,2.2vw,1.8rem)",
          letterSpacing: "-0.03em", color: "#F5F5F7",
        }}>
          Projects
        </h2>
      </div>

      {/* Grid */}
      <style>{`
        .proj-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:clamp(12px,2vw,20px);}
        @media(max-width:1023px){.proj-grid{grid-template-columns:1fr;}}
      `}</style>
      <div className="proj-grid" style={{ paddingBottom: "clamp(2rem,4vh,3rem)" }}>
        {CASE_FILES.map(proj => (
          <ProjectCard key={proj.id} proj={proj} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ proj }: { proj: typeof CASE_FILES[0] }) {
  const hasRealGithub = proj.github && proj.github !== "#";
  const hasDemo = !!proj.demo;

  return (
    <div style={{
      background: "rgba(22,22,28,0.72)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 12,
      padding: "clamp(16px,2vw,22px)",
      display: "flex", flexDirection: "column", gap: 14,
      transition: "border-color 0.2s, box-shadow 0.2s",
    }}
    onMouseEnter={e => {
      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.12)";
      (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 40px rgba(0,0,0,0.5)";
    }}
    onMouseLeave={e => {
      (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
      (e.currentTarget as HTMLElement).style.boxShadow = "none";
    }}
    >
      {/* Top row: case number + date */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.18em",
          color: "rgba(139,92,246,0.7)", textTransform: "uppercase",
        }}>
          {proj.caseNum}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 8, color: "rgba(255,255,255,0.25)" }}>
          {proj.date}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(0.95rem,1.6vw,1.2rem)",
          letterSpacing: "-0.02em", color: "#F5F5F7",
          marginBottom: 4,
        }}>
          {proj.title}
        </h3>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
          color: "rgba(255,255,255,0.3)", textTransform: "uppercase",
        }}>
          {proj.category}
        </div>
      </div>

      {/* Impact stamps */}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {proj.stamps.map(s => (
          <span key={s} style={{
            fontFamily: MONO, fontSize: 7, letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(16,185,129,0.85)",
            background: "rgba(16,185,129,0.07)",
            border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: 4, padding: "3px 8px",
          }}>
            {s}
          </span>
        ))}
      </div>

      {/* Description */}
      <p style={{
        fontFamily: BODY, fontSize: "clamp(0.76rem,0.95vw,0.86rem)",
        color: "rgba(245,245,247,0.55)", lineHeight: 1.68,
        margin: 0,
      }}>
        {proj.description}
      </p>

      {/* Stack pills */}
      <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
        {proj.stack.map(s => (
          <span key={s} style={{
            fontFamily: MONO, fontSize: 7, letterSpacing: "0.08em",
            color: "rgba(255,255,255,0.4)",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 4, padding: "2px 7px",
          }}>
            {s}
          </span>
        ))}
      </div>

      {/* Links */}
      {(hasRealGithub || hasDemo) && (
        <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
          {hasRealGithub && (
            <a
              href={proj.github!}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: 5,
                fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.4)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 5, padding: "5px 10px",
                textDecoration: "none",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#F5F5F7"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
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
                color: "rgba(59,130,246,0.75)",
                border: "1px solid rgba(59,130,246,0.2)",
                borderRadius: 5, padding: "5px 10px",
                textDecoration: "none",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = "#93C5FD"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "rgba(59,130,246,0.75)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.2)"; }}
            >
              <ExternalLink size={10} /> Live
            </a>
          )}
        </div>
      )}
    </div>
  );
}
