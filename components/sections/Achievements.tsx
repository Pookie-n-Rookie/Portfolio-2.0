"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Trophy, Award, BookOpen, Code2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface AchievementItem {
  title: string;
  detail: string;
  note: string;
}

interface AchievementCategory {
  icon: LucideIcon;
  label: string;
  items: AchievementItem[];
}

const ACHIEVEMENT_CATEGORIES: AchievementCategory[] = [
  {
    icon: Code2,
    label: "Problem Solving",
    items: [
      {
        title: "Guardian Rank — LeetCode",
        detail: "LeetCode · Peak Rating 2202",
        note: "Global Rank 215 in Biweekly Contest 155 · Global Rank 202 in Weekly Contest 491",
      },
      {
        title: "1,000+ DSA Problems Solved",
        detail: "LeetCode",
        note: "Consistent problem solving across data structures, algorithms and system-level problems",
      },
    ],
  },
  {
    icon: Trophy,
    label: "Hackathons & Competitions",
    items: [
      {
        title: "Semifinalist — Flipkart GRiD",
        detail: "AI Engineering Track · 2026",
        note: "Selected among top teams in India's largest engineering competition",
      },
      {
        title: "Second Runner-up — MLH Hacktropica",
        detail: "MLH · 2025",
        note: "Built and shipped a complete project within the hackathon timeframe",
      },
      {
        title: "4th Position — COMSYS Hackathon IV",
        detail: "ML Competition · BITS Pilani · 2024",
        note: "Competed in the Machine Learning track at BITS Pilani",
      },
    ],
  },
  {
    icon: Award,
    label: "Scholarships & Recognition",
    items: [
      {
        title: "JBNSTS Senior Scholarship 2024",
        detail: "Jagadis Bose National Science Talent Search · 2024",
        note: "Competitive merit-based scholarship awarded by the Government of West Bengal",
      },
    ],
  },
  {
    icon: BookOpen,
    label: "Academic",
    items: [
      {
        title: "99th Percentile — JEE Main 2023",
        detail: "Joint Entrance Examination · 2023",
        note: "Top 1% among over 1 million candidates nationwide",
      },
      {
        title: "WBJEE 2023 Rank: 378",
        detail: "West Bengal Joint Entrance Examination · 2023",
        note: "All-India engineering entrance; secured admission to Jadavpur University",
      },
    ],
  },
];

export function Achievements() {
  return (
    <section
      id="achievements"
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
              05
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
              margin: "0 0 16px",
            }}
          >
            Achievements
          </h2>
          <div style={{ width: 40, height: 3, background: "#C8102E" }} />
        </ScrollReveal>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 16,
            marginTop: "clamp(3rem, 5vw, 5rem)",
          }}
          className="achievements-grid"
        >
          {ACHIEVEMENT_CATEGORIES.map((category, i) => (
            <ScrollReveal key={category.label} delay={i * 0.08}>
              <div
                style={{
                  border: "1px solid rgba(23,23,23,0.1)",
                  background: "#FFFFFF",
                  padding: "32px 28px",
                  height: "100%",
                  transition: "border-color 0.2s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(200,16,46,0.25)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(23,23,23,0.1)"; }}
              >
                {/* Category header */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      border: "1px solid rgba(200,16,46,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <category.icon size={15} color="#C8102E" />
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--font-mono, monospace)",
                      fontSize: 10,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#C8102E",
                      margin: 0,
                    }}
                  >
                    {category.label}
                  </p>
                </div>

                {/* Items */}
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {category.items.map((item, j) => (
                    <div
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 14,
                        paddingBottom: j < category.items.length - 1 ? 20 : 0,
                        marginBottom: j < category.items.length - 1 ? 20 : 0,
                        borderBottom: j < category.items.length - 1 ? "1px solid rgba(23,23,23,0.07)" : "none",
                      }}
                    >
                      <div
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          background: "#C8102E",
                          flexShrink: 0,
                          marginTop: 7,
                        }}
                      />
                      <div>
                        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14, color: "#171717", margin: "0 0 3px" }}>
                          {item.title}
                        </p>
                        <p style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 10, color: "#77736D", margin: "0 0 4px" }}>
                          {item.detail}
                        </p>
                        <p style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, color: "rgba(119,115,109,0.8)", fontStyle: "italic", margin: 0, lineHeight: 1.6 }}>
                          {item.note}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .achievements-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
