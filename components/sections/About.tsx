"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

const DISPLAY = `'Manrope', var(--font-manrope, sans-serif)`;
const BODY    = `'Space Grotesk', var(--font-space, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

function MatReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <motion.div
        initial={{ y: "105%" }}
        animate={inView ? { y: 0 } : { y: "105%" }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const EXPERIENCE = [
  {
    role: "Software Engineering Intern",
    company: "PayPal",
    period: "May 2026 — Aug 2026",
    location: "Bengaluru, India",
    points: [
      "Architected an AI-driven incident orchestration framework using MCP, integrating Slack, PAL, Datadog and ELMO.",
      "Reduced Mean Time to Resolution (MTTR) by 75%+, bringing it below 6 minutes across 1,000+ daily alerts.",
      "Designed a data-driven traffic allocation model across 170+ countries using statistical conversion trends.",
    ],
    tags: ["MCP", "Claude Code", "Datadog", "AI Orchestration", "Statistical Modeling"],
  },
  {
    role: "Research Intern",
    company: "Jadavpur University",
    period: "Jan 2025 — May 2025",
    location: "Kolkata, India",
    points: [
      "Co-developed a multi-agent RAG framework using CrewAI and Tavily for autonomous retrieval and LLM synthesis.",
      "Built a semantic web-retrieval pipeline and a quantitative RAG evaluation framework. Reduced latency by 40%.",
    ],
    tags: ["Python", "CrewAI", "RAG", "LLMs", "Vector Search"],
  },
];

export function About() {
  return (
    <section
      id="about"
      style={{
        background: "#0A0A0A",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,4vw,4rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle glow */}
      <div aria-hidden="true" style={{
        position: "absolute", top: "30%", right: "-5%",
        width: "40vw", height: "40vw", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(200,16,46,0.03) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>

        {/* Section label */}
        <FadeUp>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.28em", color: "rgba(200,16,46,0.6)" }}>01</span>
            <div style={{ height: 1, width: 36, background: "rgba(200,16,46,0.25)" }} />
          </div>
        </FadeUp>

        {/* Heading */}
        <div style={{ marginBottom: "clamp(2.5rem,5vw,4rem)" }}>
          <MatReveal>
            <h2 style={{
              fontFamily: DISPLAY, fontWeight: 800,
              fontSize: "clamp(2.8rem,7vw,7rem)",
              lineHeight: 0.95, letterSpacing: "-0.03em",
              color: "#EDEDED", margin: 0,
            }}>
              ABOUT
            </h2>
          </MatReveal>
        </div>

        {/* Two-col layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem,5vw,5rem)",
          alignItems: "start",
        }}
          className="about-grid"
        >
          {/* Left — bio + education */}
          <div>
            <FadeUp delay={0.1}>
              <p style={{
                fontFamily: BODY,
                fontSize: "clamp(0.9rem,1.1vw,1rem)",
                lineHeight: 1.85, color: "rgba(237,237,237,0.45)",
                margin: "0 0 20px", maxWidth: 480,
              }}>
                I&apos;m Swarnendu Banerjee, an Information Technology undergraduate at Jadavpur University,
                graduating in 2027. My interests span Software Engineering, Artificial Intelligence,
                Agentic Systems and Infrastructure Engineering.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p style={{
                fontFamily: BODY,
                fontSize: "clamp(0.9rem,1.0vw,0.95rem)",
                lineHeight: 1.85, color: "rgba(237,237,237,0.35)",
                margin: "0 0 32px", maxWidth: 460,
              }}>
                I enjoy working at the intersection of Agentic AI, AIOps and Systems Design —
                turning complex technical problems into practical engineering solutions.
              </p>
            </FadeUp>

            {/* Education */}
            <FadeUp delay={0.2}>
              <div style={{
                border: "1px solid rgba(255,255,255,0.07)",
                padding: "clamp(14px,2vw,20px)",
                marginBottom: 20,
              }}>
                <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(200,16,46,0.5)", marginBottom: 10 }}>
                  Education
                </div>
                <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 14, color: "#EDEDED", marginBottom: 3 }}>
                  B.E. in Information Technology
                </div>
                <div style={{ fontFamily: BODY, fontSize: 12, color: "rgba(237,237,237,0.4)", marginBottom: 4 }}>
                  Jadavpur University, West Bengal, India
                </div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: MONO, fontSize: 9, color: "rgba(237,237,237,0.25)" }}>Oct 2023 – May 2027</span>
                  <span style={{ fontFamily: MONO, fontSize: 9, color: "rgba(200,16,46,0.6)" }}>CGPA 9.0 / 10</span>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right — photo */}
          <FadeUp delay={0.08}>
            <div style={{
              aspectRatio: "3 / 4",
              background: "#111111",
              overflow: "hidden",
              position: "relative",
              maxHeight: 420,
            }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/intro2.jpg"
                alt="Swarnendu Banerjee"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "cover", objectPosition: "center top",
                  display: "block",
                }}
              />
              {/* Corner accents */}
              <div style={{ position: "absolute", top: 10, left: 10, width: 14, height: 14, borderTop: "1px solid rgba(200,16,46,0.4)", borderLeft: "1px solid rgba(200,16,46,0.4)" }} />
              <div style={{ position: "absolute", bottom: 10, right: 10, width: 14, height: 14, borderBottom: "1px solid rgba(200,16,46,0.4)", borderRight: "1px solid rgba(200,16,46,0.4)" }} />
            </div>
          </FadeUp>
        </div>

        {/* Experience */}
        <div style={{ marginTop: "clamp(3.5rem,7vw,6rem)" }}>
          <FadeUp>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36 }}>
              <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.28em", color: "rgba(200,16,46,0.6)" }}>XP</span>
              <div style={{ height: 1, width: 36, background: "rgba(200,16,46,0.25)" }} />
              <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", color: "rgba(237,237,237,0.2)" }}>Experience</span>
            </div>
          </FadeUp>

          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(2rem,4vw,3rem)" }}>
            {EXPERIENCE.map((exp, i) => (
              <FadeUp key={exp.company} delay={i * 0.08}>
                <div style={{
                  borderLeft: "1px solid rgba(255,255,255,0.07)",
                  paddingLeft: "clamp(16px,2.5vw,28px)",
                }}>
                  {/* Meta row */}
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10, flexWrap: "wrap" }}>
                    <span style={{
                      fontFamily: BODY, fontWeight: 600, fontSize: 13,
                      color: "#C8102E",
                      border: "1px solid rgba(200,16,46,0.3)",
                      borderRadius: 20, padding: "3px 14px",
                    }}>
                      {exp.company}
                    </span>
                    <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.12em", color: "rgba(237,237,237,0.25)" }}>
                      {exp.period}
                    </span>
                    <span style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.08em", color: "rgba(237,237,237,0.18)" }}>
                      {exp.location}
                    </span>
                  </div>

                  {/* Role */}
                  <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 14, color: "rgba(237,237,237,0.75)", marginBottom: 10 }}>
                    {exp.role}
                  </div>

                  {/* Points */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 12 }}>
                    {exp.points.map((pt, j) => (
                      <p key={j} style={{
                        fontFamily: BODY, fontSize: "clamp(12px,0.95vw,13px)",
                        color: "rgba(237,237,237,0.3)", lineHeight: 1.75,
                        margin: 0, paddingLeft: 12,
                        borderLeft: "1px solid rgba(200,16,46,0.15)",
                      }}>
                        {pt}
                      </p>
                    ))}
                  </div>

                  {/* Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {exp.tags.map(tag => (
                      <span key={tag} style={{
                        fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
                        textTransform: "uppercase", color: "rgba(237,237,237,0.25)",
                        border: "1px solid rgba(255,255,255,0.07)",
                        padding: "3px 10px",
                      }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
