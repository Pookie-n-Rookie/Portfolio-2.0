"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface LeadershipEntry {
  id: number;
  org: string;
  institution: string;
  role: string;
  period: string;
  type: string;
  contributions: string[];
}

const LEADERSHIP: LeadershipEntry[] = [
  {
    id: 1,
    org: "ACM Student Chapter",
    institution: "Jadavpur University",
    role: "Technical Lead",
    period: "September 2025 — August 2026",
    type: "Technical Community",
    contributions: [
      "Organized ICPC preliminary mock contests for competitive programming preparation.",
      "Organized technical guest sessions focused on AI Agents and emerging AI technologies.",
      "Contributed to technical community activities and knowledge-sharing initiatives.",
    ],
  },
  {
    id: 2,
    org: "Code Club JUSL",
    institution: "Jadavpur University",
    role: "AI/ML Team Member · Treasurer & AI/ML Team Lead",
    period: "September 2025 — June 2026",
    type: "Club",
    contributions: [
      "Conducted technical sessions on Generative AI for club members.",
      "Conducted sessions covering Agentic AI concepts and applications.",
      "Participated in AI/ML community learning initiatives across the university.",
    ],
  },
  {
    id: 3,
    org: "Aerospace Club",
    institution: "Jadavpur University",
    role: "Tech & Management Team",
    period: "June 2025 — January 2026",
    type: "Club",
    contributions: [
      "Part of the Tech and Management team at the Aerospace Club, Jadavpur University.",
    ],
  },
  {
    id: 4,
    org: "Sherlocked — Srijan 2026",
    institution: "Jadavpur University",
    role: "Point of Contact (POC)",
    period: "2026",
    type: "Event",
    contributions: [
      "POC for Sherlocked, the flagship CTF and data challenge event at Srijan 2026.",
      "Focus areas: CTFs, SQL and Data Analysis challenges.",
    ],
  },
];

export function Leadership() {
  return (
    <section
      id="leadership"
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
              07
            </span>
            <div style={{ height: 1, width: 48, background: "rgba(200,16,46,0.3)" }} />
          </div>
          <h2
            style={{
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 800,
              fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
              lineHeight: 1,
              letterSpacing: "-0.025em",
              color: "#171717",
              margin: "0 0 10px",
            }}
          >
            Beyond<br />Engineering
          </h2>
          <p
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#77736D",
              margin: "0 0 16px",
            }}
          >
            Leadership · Collaboration · Community
          </p>
          <div style={{ width: 40, height: 3, background: "#C8102E" }} />
        </ScrollReveal>

        {/* Timeline */}
        <div
          style={{
            marginTop: "clamp(3rem, 5vw, 5rem)",
            position: "relative",
          }}
        >
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "clamp(16px, 2vw, 24px)",
              top: 8,
              bottom: 8,
              width: 1,
              background: "rgba(200,16,46,0.15)",
            }}
            className="timeline-line"
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(32px, 5vw, 48px)" }}>
            {LEADERSHIP.map((entry, i) => (
              <ScrollReveal key={entry.id} delay={i * 0.08}>
                <div
                  style={{
                    paddingLeft: "clamp(52px, 6vw, 72px)",
                    position: "relative",
                  }}
                  className="timeline-entry"
                >
                  {/* Timeline dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: "clamp(10px, 1.4vw, 18px)",
                      top: 6,
                      width: 12,
                      height: 12,
                      borderRadius: "50%",
                      border: "2px solid #C8102E",
                      background: "#F0EEE6",
                      zIndex: 1,
                    }}
                  />

                  {/* Card */}
                  <div
                    style={{
                      border: "1px solid rgba(23,23,23,0.1)",
                      background: "#FFFFFF",
                      padding: "clamp(20px, 2.5vw, 28px)",
                      transition: "border-color 0.2s, box-shadow 0.2s",
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "rgba(200,16,46,0.25)";
                      el.style.boxShadow = "0 8px 24px rgba(23,23,23,0.06)";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "rgba(23,23,23,0.1)";
                      el.style.boxShadow = "none";
                    }}
                  >
                    {/* Header row */}
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 6 }}>
                          <span
                            style={{
                              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                              fontWeight: 700,
                              fontSize: "clamp(14px, 1.2vw, 16px)",
                              color: "#171717",
                            }}
                          >
                            {entry.org}
                          </span>
                          <span
                            style={{
                              fontFamily: "var(--font-mono, monospace)",
                              fontSize: 9,
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "#77736D",
                              border: "1px solid rgba(23,23,23,0.1)",
                              padding: "2px 8px",
                            }}
                          >
                            {entry.type}
                          </span>
                        </div>
                        <p
                          style={{
                            fontFamily: "var(--font-mono, monospace)",
                            fontSize: 10,
                            color: "rgba(119,115,109,0.6)",
                            margin: 0,
                          }}
                        >
                          {entry.institution}
                        </p>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--font-mono, monospace)",
                          fontSize: 10,
                          color: "rgba(119,115,109,0.5)",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {entry.period}
                      </span>
                    </div>

                    {/* Role */}
                    <p
                      style={{
                        fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                        fontWeight: 600,
                        fontSize: 13,
                        color: "#C8102E",
                        margin: "0 0 12px",
                        letterSpacing: "0.01em",
                      }}
                    >
                      {entry.role}
                    </p>

                    {/* Contributions */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      {entry.contributions.map((point, j) => (
                        <p
                          key={j}
                          style={{
                            fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                            fontSize: "clamp(12px, 1vw, 13px)",
                            color: "#77736D",
                            lineHeight: 1.75,
                            margin: 0,
                            paddingLeft: 12,
                            borderLeft: "2px solid rgba(200,16,46,0.15)",
                          }}
                        >
                          {point}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 639px) {
          .timeline-line { display: none !important; }
          .timeline-entry { padding-left: 0 !important; }
        }
      `}</style>
    </section>
  );
}
