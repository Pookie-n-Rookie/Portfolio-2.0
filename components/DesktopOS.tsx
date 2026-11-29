"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Briefcase, Code2, Layers, Mail, ArrowLeft } from "lucide-react";
import { AboutApp }      from "@/components/apps/AboutApp";
import { ExperienceApp } from "@/components/apps/ExperienceApp";
import { ProjectsApp }   from "@/components/apps/ProjectsApp";
import { SkillsApp }     from "@/components/apps/SkillsApp";
import { ContactApp }    from "@/components/apps/ContactApp";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

type AppId = "about" | "experience" | "projects" | "skills" | "contact";

const APPS = [
  { id: "about"      as AppId, label: "About",      desc: "Story & Identity",  Icon: User,      accent: "#F5F5F7" },
  { id: "experience" as AppId, label: "Experience", desc: "Career Timeline",   Icon: Briefcase, accent: "#3B82F6" },
  { id: "projects"   as AppId, label: "Projects",   desc: "Engineering",       Icon: Code2,     accent: "#8B5CF6" },
  { id: "skills"     as AppId, label: "Skills",     desc: "Stack & Wins",      Icon: Layers,    accent: "#10B981" },
  { id: "contact"    as AppId, label: "Contact",    desc: "Reach Out",         Icon: Mail,      accent: "#F59E0B" },
];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit", minute: "2-digit",
        hour12: false, timeZone: "Asia/Kolkata",
      });
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return <>{t}&thinsp;IST</>;
}

export function DesktopOS({ onReplayIntro }: { onReplayIntro: () => void }) {
  const [activeApp, setActiveApp] = useState<AppId | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveApp(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const renderApp = useCallback((id: AppId) => {
    switch (id) {
      case "about":      return <AboutApp />;
      case "experience": return <ExperienceApp />;
      case "projects":   return <ProjectsApp />;
      case "skills":     return <SkillsApp />;
      case "contact":    return <ContactApp />;
    }
  }, []);

  const activeLabel = activeApp
    ? APPS.find(a => a.id === activeApp)?.label
    : null;

  return (
    <div style={{
      position: "absolute", inset: 0,
      background: "#0B0B0F",
      display: "flex", flexDirection: "column",
      overflow: "hidden",
    }}>
      {/* Subtle radial ambient */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background:
          "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(59,130,246,0.03) 0%, transparent 70%)",
      }} />

      {/* ── Top OS bar ── */}
      <motion.header
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        style={{
          height: 36, flexShrink: 0,
          display: "flex", alignItems: "center",
          padding: "0 clamp(12px,2vw,20px)",
          gap: 10,
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(11,11,15,0.94)",
          backdropFilter: "blur(16px)",
          position: "relative", zIndex: 20,
        }}
      >
        {/* Left: branding + breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, minWidth: 0 }}>
          <div className="pulse" style={{
            width: 5, height: 5, borderRadius: "50%",
            background: "#10B981", flexShrink: 0,
          }} />
          <span style={{
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
            color: "rgba(255,255,255,0.22)", whiteSpace: "nowrap",
          }}>SWARNENDU OS</span>
          {activeLabel && (
            <span style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.14)",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              paddingLeft: 8, marginLeft: 2, whiteSpace: "nowrap",
            }}>
              / {activeLabel.toUpperCase()}
            </span>
          )}
        </div>

        {/* Center: IST clock */}
        <span style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
          color: "rgba(255,255,255,0.18)",
          position: "absolute", left: "50%", transform: "translateX(-50%)",
          whiteSpace: "nowrap",
        }}>
          <Clock />
        </span>

        {/* Right: Replay */}
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onReplayIntro}
            style={{
              fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.18)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.07)",
              padding: "3px 8px", cursor: "pointer",
              transition: "border-color 0.2s, color 0.2s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "rgba(59,130,246,0.7)"; e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.18)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
          >
            Replay
          </button>
        </div>
      </motion.header>

      {/* ── Desktop canvas ── */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {/* Architectural dot grid */}
        <div aria-hidden style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.013) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.013) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }} />

        {/* Desktop icons + greeting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
            gap: "clamp(1.5rem,3.5vh,2.5rem)",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.12)",
              marginBottom: 8,
            }}>
              Workspace Active
            </div>
            <div style={{
              fontFamily: DISPLAY, fontWeight: 700,
              fontSize: "clamp(0.85rem,1.4vw,1.2rem)",
              color: "rgba(245,245,247,0.45)",
              letterSpacing: "-0.02em",
            }}>
              Select an app to explore.
            </div>
          </div>

          {/* App icon grid */}
          <style>{`
            .os-icons{display:flex;flex-wrap:wrap;gap:clamp(10px,1.4vw,18px);justify-content:center;max-width:600px;padding:0 20px;}
            @media(max-width:1023px){.os-icons{max-width:320px;gap:14px;}}
          `}</style>
          <div className="os-icons">
            {APPS.map((app, i) => (
              <AppIcon key={app.id} app={app} index={i} onClick={() => setActiveApp(app.id)} />
            ))}
          </div>

          {/* ESC hint */}
          <span style={{
            fontFamily: MONO, fontSize: 7, letterSpacing: "0.2em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.08)",
          }}>
            ESC to close · click to open
          </span>
        </motion.div>

        {/* ── App window overlay ── */}
        <AnimatePresence mode="wait">
          {activeApp && (
            <motion.div
              key={activeApp}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0,  scale: 1 }}
              exit={{    opacity: 0, y: 14, scale: 0.985 }}
              transition={{ duration: 0.26, ease: EASE }}
              style={{
                position: "absolute", inset: 0,
                background: "#0B0B0F",
                display: "flex", flexDirection: "column",
                zIndex: 10,
              }}
            >
              {/* App title bar */}
              <div style={{
                height: 44, flexShrink: 0,
                display: "flex", alignItems: "center",
                padding: "0 clamp(14px,2vw,20px)", gap: 10,
                borderBottom: "1px solid rgba(255,255,255,0.055)",
                background: "rgba(11,11,15,0.98)",
              }}>
                <button
                  onClick={() => setActiveApp(null)}
                  style={{
                    display: "flex", alignItems: "center", gap: 5,
                    background: "transparent", border: "none",
                    color: "rgba(255,255,255,0.35)",
                    fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
                    cursor: "pointer", padding: "4px 0",
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.35)"; }}
                >
                  <ArrowLeft size={11} />
                  Back
                </button>
                <span style={{ fontFamily: MONO, fontSize: 8, color: "rgba(255,255,255,0.1)" }}>·</span>
                <span style={{
                  fontFamily: BODY, fontSize: 13, fontWeight: 500,
                  color: "rgba(255,255,255,0.6)", letterSpacing: "-0.01em",
                }}>
                  {APPS.find(a => a.id === activeApp)?.label}
                </span>
              </div>

              {/* Scrollable content */}
              <div style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
                {renderApp(activeApp)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AppIcon({
  app, index, onClick,
}: {
  app: typeof APPS[0];
  index: number;
  onClick: () => void;
}) {
  const { Icon, label, desc, accent } = app;
  return (
    <motion.button
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.14 + index * 0.07, ease: [0.22, 0.6, 0.36, 1] }}
      whileHover={{
        y: -6,
        boxShadow: `0 24px 56px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.1)`,
      }}
      whileTap={{ scale: 0.93 }}
      onClick={onClick}
      style={{
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 10,
        width:   "clamp(70px, 7.5vw, 94px)",
        height:  "clamp(78px, 8.5vw, 104px)",
        background: "rgba(22,22,28,0.72)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "clamp(14px,2vw,20px)",
        cursor: "pointer",
        padding: "clamp(10px,1.4vw,15px) clamp(8px,1vw,12px)",
        position: "relative", overflow: "hidden",
      }}
    >
      {/* Coloured radial glow at bottom */}
      <div aria-hidden style={{
        position: "absolute", inset: 0, opacity: 0.07,
        background: `radial-gradient(circle at 50% 110%, ${accent}, transparent 68%)`,
        pointerEvents: "none",
      }} />

      <Icon
        size={22}
        style={{ color: accent, position: "relative", zIndex: 1, flexShrink: 0 }}
      />

      <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
        <div style={{
          fontFamily: BODY, fontSize: "clamp(9px,1vw,12px)", fontWeight: 500,
          color: "rgba(245,245,247,0.78)", letterSpacing: "-0.01em", whiteSpace: "nowrap",
        }}>
          {label}
        </div>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(6px,0.7vw,8px)",
          color: "rgba(255,255,255,0.22)", letterSpacing: "0.06em",
          whiteSpace: "nowrap", marginTop: 2,
        }}>
          {desc}
        </div>
      </div>
    </motion.button>
  );
}
