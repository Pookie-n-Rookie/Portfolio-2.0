"use client";

import { useEffect, useState } from "react";
import { SOCIAL_LINKS } from "@/lib/config";

const MONO = `var(--font-mono, 'Courier New', monospace)`;

const NAV_LINKS = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Connect",  href: "#connect"  },
];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 10000);
    return () => clearInterval(id);
  }, []);
  return <>{time}</>;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      height: 40,
      background: scrolled ? "rgba(10,10,10,0.92)" : "rgba(10,10,10,0.6)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      display: "flex", alignItems: "center",
      transition: "background 0.3s",
    }}>
      <div style={{
        width: "100%", maxWidth: 1400, margin: "0 auto",
        padding: "0 clamp(1rem,3vw,2.5rem)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        {/* Left — logo */}
        <a href="#home" style={{
          display: "flex", alignItems: "center", gap: 7,
          textDecoration: "none",
        }}>
          <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C8102E" }} />
          <span style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.28em",
            textTransform: "uppercase", color: "rgba(237,237,237,0.4)",
          }}>
            SB_OS
          </span>
        </a>

        {/* Center — nav links (desktop) */}
        <nav style={{ display: "flex", alignItems: "center", gap: 28 }} className="nb-desktop">
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} style={{
              fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
              textTransform: "uppercase", color: "rgba(237,237,237,0.3)",
              textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#EDEDED"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(237,237,237,0.3)"; }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right — resume + clock */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }} className="nb-desktop">
          <span style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em",
            color: "rgba(237,237,237,0.2)",
          }}>
            <Clock />
          </span>
          <a href={SOCIAL_LINKS.resume} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
            textTransform: "uppercase", color: "rgba(200,16,46,0.65)",
            textDecoration: "none", border: "1px solid rgba(200,16,46,0.25)",
            padding: "4px 12px", transition: "border-color 0.2s, color 0.2s",
          }}
            onMouseEnter={e => {
              const a = e.currentTarget as HTMLAnchorElement;
              a.style.color = "#C8102E";
              a.style.borderColor = "rgba(200,16,46,0.6)";
            }}
            onMouseLeave={e => {
              const a = e.currentTarget as HTMLAnchorElement;
              a.style.color = "rgba(200,16,46,0.65)";
              a.style.borderColor = "rgba(200,16,46,0.25)";
            }}
          >
            Résumé
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nb-mobile"
          onClick={() => setMobileOpen(o => !o)}
          style={{
            background: "transparent", border: "none",
            color: "rgba(237,237,237,0.4)", cursor: "pointer", padding: 4,
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.2em",
            textTransform: "uppercase", display: "none",
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? "✕" : "MENU"}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div style={{
          position: "fixed", inset: 0, top: 40,
          background: "rgba(10,10,10,0.97)",
          backdropFilter: "blur(20px)",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 32,
          zIndex: 99,
        }}>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} style={{
              fontFamily: MONO, fontSize: 11, letterSpacing: "0.3em",
              textTransform: "uppercase", color: "rgba(237,237,237,0.5)",
              textDecoration: "none",
            }}>
              {l.label}
            </a>
          ))}
          <a href={SOCIAL_LINKS.resume} target="_blank" rel="noopener noreferrer" style={{
            fontFamily: MONO, fontSize: 10, letterSpacing: "0.22em",
            textTransform: "uppercase", color: "#C8102E",
            textDecoration: "none", border: "1px solid rgba(200,16,46,0.4)",
            padding: "10px 24px", marginTop: 8,
          }}>
            Résumé
          </a>
        </div>
      )}

      <style>{`
        @media (min-width: 640px) {
          .nb-desktop { display: flex !important; }
          .nb-mobile  { display: none !important; }
        }
        @media (max-width: 639px) {
          .nb-desktop { display: none !important; }
          .nb-mobile  { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
