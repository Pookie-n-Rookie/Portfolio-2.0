"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";

const EXPLORATIONS = [
  {
    id: "01",
    title: "AIOps & Intelligent Automation",
    description:
      "Exploring AI-powered incident management, observability, automated diagnosis and operational intelligence. Building on work done at PayPal on production incident orchestration.",
  },
  {
    id: "02",
    title: "Agentic AI",
    description:
      "Exploring autonomous agents, multi-agent orchestration, tool-calling and context-aware AI applications. Interested in how agents reason, plan and act across complex workflows.",
  },
  {
    id: "03",
    title: "Systems Engineering",
    description:
      "Interested in understanding operating systems, networking, distributed communication and infrastructure automation. Learning how software and hardware interact at scale.",
  },
  {
    id: "04",
    title: "System Design",
    description:
      "Exploring scalable architectures, event-driven systems, reliability patterns, performance and distributed systems. Focused on building systems that hold up under real conditions.",
  },
  {
    id: "05",
    title: "Backend Engineering",
    description:
      "Interested in APIs, databases, messaging systems, concurrency and reliable backend architecture. Focused on the infrastructure that makes applications work correctly.",
  },
];

export function WhatImExploring() {
  return (
    <section
      id="exploring"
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
              06
            </span>
            <div style={{ height: 1, width: 48, background: "rgba(200,16,46,0.3)" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: "clamp(3rem, 5vw, 5rem)" }}>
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
                What I&apos;m<br />Exploring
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
              Professional interests — areas I&apos;m actively learning, building in and want to go deeper on.
            </p>
          </div>
        </ScrollReveal>

        {/* Exploration items */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {EXPLORATIONS.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 0.06}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "80px 1fr",
                  gap: "clamp(20px, 3vw, 48px)",
                  padding: "clamp(20px, 3vw, 32px) 0",
                  borderBottom: i < EXPLORATIONS.length - 1 ? "1px solid rgba(23,23,23,0.07)" : "none",
                  transition: "background 0.2s",
                  borderRadius: 2,
                }}
                className="exploration-row"
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.paddingLeft = "16px";
                  (e.currentTarget as HTMLDivElement).style.paddingRight = "16px";
                  (e.currentTarget as HTMLDivElement).style.background = "#F0EEE6";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.paddingLeft = "0";
                  (e.currentTarget as HTMLDivElement).style.paddingRight = "0";
                  (e.currentTarget as HTMLDivElement).style.background = "transparent";
                }}
              >
                <span
                  style={{
                    fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
                    fontWeight: 800,
                    fontSize: "clamp(1.8rem, 3vw, 3rem)",
                    color: "rgba(23,23,23,0.07)",
                    lineHeight: 1,
                    paddingTop: 4,
                    userSelect: "none",
                  }}
                >
                  {item.id}
                </span>
                <div>
                  <h3
                    style={{
                      fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                      fontWeight: 700,
                      fontSize: "clamp(1rem, 1.5vw, 1.3rem)",
                      color: "#171717",
                      margin: "0 0 10px",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                      fontSize: "clamp(13px, 1vw, 15px)",
                      color: "#77736D",
                      lineHeight: 1.8,
                      margin: 0,
                      maxWidth: 680,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .exploration-row {
          transition: padding 0.2s, background 0.2s !important;
        }
        @media (max-width: 639px) {
          .exploration-row {
            grid-template-columns: 50px 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
