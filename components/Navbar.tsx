"use client";

import { useEffect, useState } from "react";

const MONO = "var(--font-mono, 'JetBrains Mono', monospace)";
const JAKARTA = "var(--font-jakarta, 'Plus Jakarta Sans', sans-serif)";

const NAV_LINKS = [
  { label: "ABOUT",      href: "#about" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "PROJECTS",   href: "#projects" },
  { label: "SKILLS",     href: "#skills" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 clamp(20px, 4vw, 56px)",
        height: "clamp(52px, 6vh, 68px)",
        background: scrolled ? "rgba(242,242,242,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(10,10,10,0.08)" : "none",
        transition: "background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
      }}
    >
      {/* Left: brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 24, height: 24,
          background: "#0A0A0A",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontFamily: MONO, fontSize: 9, fontWeight: 700, color: "#F2F2F2", letterSpacing: "0.05em" }}>SB</span>
        </div>
        <span style={{
          fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em",
          textTransform: "uppercase", color: "#0A0A0A", fontWeight: 500,
        }}>
          SWARNENDU BANERJEE
        </span>
      </div>

      {/* Center: nav links */}
      <div style={{
        display: "flex", alignItems: "center", gap: 0,
        position: "absolute", left: "50%", transform: "translateX(-50%)",
      }}>
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            style={{
              fontFamily: MONO, fontSize: 10, letterSpacing: "0.12em",
              textTransform: "uppercase", color: "#0A0A0A",
              textDecoration: "none", padding: "0 clamp(10px, 1.5vw, 20px)",
              borderLeft: i > 0 ? "1px solid rgba(10,10,10,0.15)" : "none",
              opacity: 0.65,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "0.65"; }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Right: hire me */}
      <a
        href="#contact"
        style={{
          fontFamily: MONO, fontSize: 10, letterSpacing: "0.12em",
          textTransform: "uppercase", color: "#0A0A0A",
          textDecoration: "none",
          border: "1px solid #0A0A0A",
          padding: "7px 16px",
          transition: "background 0.2s, color 0.2s",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = "#0A0A0A";
          el.style.color = "#F2F2F2";
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.background = "transparent";
          el.style.color = "#0A0A0A";
        }}
      >
        HIRE ME
      </a>
    </nav>
  );
}
