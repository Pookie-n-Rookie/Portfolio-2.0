"use client";

import { useState, useEffect, useRef } from "react";
import { LivingTimeline } from "./LivingTimeline";
import { AboutSection }       from "@/components/sections/AboutSection";
import { ExperienceSection }  from "@/components/sections/ExperienceSection";
import { SkillsSection }      from "@/components/sections/SkillsSection";
import { ProjectsSection }    from "@/components/sections/ProjectsSection";
import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection }     from "@/components/sections/ContactSection";
import { motion }             from "framer-motion";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;

const SECTIONS = [
  { id: "about",        label: "Origin",         num: "01" },
  { id: "experience",   label: "Time Dimension",  num: "02" },
  { id: "skills",       label: "Intelligence",    num: "03" },
  { id: "projects",     label: "Creation",        num: "04" },
  { id: "achievements", label: "Milestones",      num: "05" },
  { id: "contact",      label: "Next Chapter",    num: "06" },
];

export function PortfolioLayout({ onReplayIntro }: { onReplayIntro: () => void }) {
  const [activeSection, setActiveSection] = useState("about");
  const [scrollPct, setScrollPct] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const scrollTop  = window.scrollY;
        const docHeight  = document.body.scrollHeight - window.innerHeight;
        setScrollPct(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

        // Active section detection
        const viewMid = scrollTop + window.innerHeight * 0.45;
        for (const sec of [...SECTIONS].reverse()) {
          const el = document.getElementById(sec.id);
          if (el && el.offsetTop <= viewMid) {
            setActiveSection(sec.id);
            break;
          }
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const activeInfo = SECTIONS.find(s => s.id === activeSection) ?? SECTIONS[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{ position: "relative", minHeight: "100vh" }}
    >
      {/* Top bar */}
      <div style={{
        position: "fixed",
        top: 0, left: 64, right: 0,
        height: 52,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: "clamp(20px,4vw,48px)",
        paddingRight: "clamp(20px,4vw,48px)",
        zIndex: 40,
        background: "transparent",
        pointerEvents: "none",
      }}>
        {/* SB brand */}
        <button
          onClick={onReplayIntro}
          style={{
            fontFamily: DISPLAY,
            fontWeight: 800,
            fontSize: "1.3rem",
            letterSpacing: "-0.04em",
            color: "#C8102E",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            pointerEvents: "auto",
            lineHeight: 1,
          }}
        >
          SB
        </button>

        {/* Active section label */}
        <div style={{
          fontFamily: MONO,
          fontSize: "8px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(23,23,23,0.4)",
          pointerEvents: "none",
        }}>
          {activeInfo.num}&nbsp;—&nbsp;{activeInfo.label}
        </div>
      </div>

      {/* Scroll progress bar */}
      <div style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        height: 2,
        background: "rgba(200,16,46,0.08)",
        zIndex: 60,
        pointerEvents: "none",
      }}>
        <div style={{
          height: "100%",
          width: `${scrollPct}%`,
          background: "#C8102E",
          transition: "width 0.1s linear",
        }} />
      </div>

      {/* Living Timeline sidebar */}
      <LivingTimeline sections={SECTIONS} activeSection={activeSection} />

      {/* Main content */}
      <div style={{ paddingLeft: "clamp(64px, 6vw, 80px)" }}>
        <section id="about">
          <AboutSection />
        </section>

        <section id="experience">
          <ExperienceSection />
        </section>

        <section id="skills">
          <SkillsSection />
        </section>

        <section id="projects">
          <ProjectsSection />
        </section>

        <section id="achievements">
          <AchievementsSection />
        </section>

        <section id="contact">
          <ContactSection />
        </section>
      </div>

      {/* Mobile nav dots (bottom center) */}
      <style>{`
        .mobile-nav { display: none; }
        @media (max-width: 767px) { .mobile-nav { display: flex; } }
      `}</style>
      <div className="mobile-nav" style={{
        position: "fixed",
        bottom: 20,
        left: "50%",
        transform: "translateX(-50%)",
        gap: 8,
        alignItems: "center",
        background: "rgba(240,238,230,0.9)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(200,16,46,0.12)",
        borderRadius: 20,
        padding: "8px 14px",
        zIndex: 60,
        pointerEvents: "auto",
      }}>
        {SECTIONS.map(sec => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            title={sec.label}
            style={{ display: "flex", alignItems: "center" }}
          >
            <div style={{
              width: activeSection === sec.id ? 20 : 6,
              height: 6,
              borderRadius: 3,
              background: activeSection === sec.id ? "#C8102E" : "rgba(200,16,46,0.25)",
              transition: "all 0.3s ease",
            }} />
          </a>
        ))}
      </div>
    </motion.div>
  );
}
