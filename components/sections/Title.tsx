"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { SOCIAL_LINKS } from "@/lib/config";

const DISPLAY = `'Manrope', var(--font-manrope, sans-serif)`;
const BODY    = `'Space Grotesk', var(--font-space, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

/* ── Mat reveal: overflow-hidden parent + y-slide child ── */
function MatLine({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div style={{ overflow: "hidden", lineHeight: 1 }}>
      <motion.div
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── Fade-up: for subtitle row + status ── */
function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const APP_ICONS = [
  { num: "01", label: "ABOUT",    desc: "Who I am",      href: "#about"    },
  { num: "02", label: "PROJECTS", desc: "What I build",  href: "#projects" },
  { num: "03", label: "CONNECT",  desc: "Get in touch",  href: "#connect"  },
  { num: "04", label: "RÉSUMÉ",   desc: "Download CV",   href: SOCIAL_LINKS.resume },
];

function AppIcon({ num, label, desc, href, index }: typeof APP_ICONS[0] & { index: number }) {
  const isExternal = !href.startsWith("#");
  return (
    <motion.a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.1 + index * 0.09, ease: EASE }}
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        border: "1px solid rgba(255,255,255,0.07)",
        padding: "clamp(16px,2vw,22px)",
        aspectRatio: "1 / 1",
        width: "clamp(90px,10vw,130px)",
        textDecoration: "none",
        position: "relative",
        transition: "border-color 0.25s, background 0.25s",
        cursor: "pointer",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "rgba(200,16,46,0.5)";
        el.style.background = "rgba(200,16,46,0.04)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.background = "transparent";
      }}
    >
      {/* Number */}
      <span style={{
        fontFamily: MONO, fontSize: 9, letterSpacing: "0.2em",
        color: "rgba(200,16,46,0.6)",
      }}>
        {num}
      </span>

      {/* Center dot */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "rgba(255,255,255,0.12)",
        }} />
      </div>

      {/* Label + desc */}
      <div>
        <div style={{
          fontFamily: MONO, fontSize: 9,
          letterSpacing: "0.18em", textTransform: "uppercase",
          color: "rgba(237,237,237,0.85)", marginBottom: 3,
        }}>
          {label}
        </div>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em",
          color: "rgba(237,237,237,0.25)",
        }}>
          {desc}
        </div>
      </div>
    </motion.a>
  );
}

export function Title() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100svh",
        background: "#0A0A0A",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        paddingTop: 40,
        overflow: "hidden",
      }}
    >
      {/* Subtle radial glow behind name */}
      <div aria-hidden="true" style={{
        position: "absolute",
        top: "20%", left: "-10%",
        width: "60vw", height: "60vw",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(200,16,46,0.04) 0%, transparent 65%)",
        pointerEvents: "none",
      }} />

      {/* Main content */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "clamp(2rem,5vw,4rem) clamp(1.5rem,4vw,4rem)",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Status badge */}
        <FadeUp delay={0.1}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            marginBottom: "clamp(1.5rem,3vw,2.5rem)",
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 8px rgba(34,197,94,0.6)",
            }} />
            <span style={{
              fontFamily: MONO, fontSize: 9, letterSpacing: "0.22em",
              textTransform: "uppercase", color: "rgba(237,237,237,0.3)",
            }}>
              Open to Opportunities
            </span>
          </div>
        </FadeUp>

        {/* Name — mat reveal */}
        <div style={{ marginBottom: "clamp(1.2rem,2.5vw,2rem)" }}>
          <MatLine delay={0.2}>
            <h1 style={{
              fontFamily: DISPLAY, fontWeight: 900,
              fontSize: "clamp(3.2rem,10vw,13rem)",
              lineHeight: 0.92, letterSpacing: "-0.03em",
              color: "#EDEDED", margin: 0,
              whiteSpace: "nowrap",
            }}>
              SWARNENDU
            </h1>
          </MatLine>

          <MatLine delay={0.32}>
            <h1 style={{
              fontFamily: DISPLAY, fontWeight: 900,
              fontSize: "clamp(3.2rem,10vw,13rem)",
              lineHeight: 0.92, letterSpacing: "-0.03em",
              color: "#C8102E", margin: 0,
              whiteSpace: "nowrap",
            }}>
              BANERJEE
            </h1>
          </MatLine>
        </div>

        {/* Subtitle row */}
        <FadeUp delay={0.6}>
          <div style={{
            display: "flex", alignItems: "center", gap: "clamp(10px,2vw,20px)",
            flexWrap: "wrap", marginBottom: "clamp(2.5rem,5vw,4rem)",
          }}>
            <span style={{
              fontFamily: BODY, fontSize: "clamp(11px,1.1vw,14px)",
              color: "rgba(237,237,237,0.4)", letterSpacing: "0.01em",
            }}>
              Software Engineer
            </span>
            <span style={{ width: 1, height: 12, background: "rgba(255,255,255,0.1)" }} />
            <span style={{
              fontFamily: BODY, fontSize: "clamp(11px,1.1vw,14px)",
              color: "rgba(237,237,237,0.4)",
            }}>
              AI / ML
            </span>
            <span style={{ width: 1, height: 12, background: "rgba(255,255,255,0.1)" }} />
            <span style={{
              fontFamily: BODY, fontSize: "clamp(11px,1.1vw,14px)",
              color: "rgba(237,237,237,0.4)",
            }}>
              Jadavpur University · 2027
            </span>
          </div>
        </FadeUp>

        {/* App icons — staggered mat */}
        <div style={{ display: "flex", gap: "clamp(8px,1.2vw,14px)", flexWrap: "wrap" }}>
          {APP_ICONS.map((icon, i) => (
            <AppIcon key={icon.label} {...icon} index={i} />
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.0, ease: "easeIn" }}
        style={{
          padding: "clamp(16px,2.5vw,28px) clamp(1.5rem,4vw,4rem)",
          display: "flex", alignItems: "center", gap: 10,
          position: "relative", zIndex: 1,
        }}
      >
        <div style={{ width: 20, height: 1, background: "rgba(255,255,255,0.12)" }} />
        <span style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.25em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.18)",
        }}>
          Scroll to explore
        </span>
      </motion.div>

      {/* Corner grid lines */}
      <div aria-hidden="true" style={{
        position: "absolute", bottom: 0, right: 0,
        width: 120, height: 120,
        borderTop: "1px solid rgba(255,255,255,0.03)",
        borderLeft: "1px solid rgba(255,255,255,0.03)",
        pointerEvents: "none",
      }} />
    </section>
  );
}
