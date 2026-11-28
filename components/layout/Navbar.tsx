"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/config";

const NAV_LINKS = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Projects",     href: "#projects" },
  { label: "Experience",   href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Leadership",   href: "#leadership" },
  { label: "Contact",      href: "#contact" },
];

export function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [activeHash,  setActiveHash]  = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1));
    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting);
        if (visible.length) setActiveHash("#" + visible[0].target.id);
      },
      { threshold: 0.3 }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.3s, border-color 0.3s",
        background: scrolled ? "rgba(240,238,230,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(23,23,23,0.08)" : "1px solid transparent",
      }}
    >
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>

          {/* Wordmark */}
          <a
            href="#home"
            style={{
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 800,
              fontSize: 18,
              letterSpacing: "-0.02em",
              color: "#171717",
              textDecoration: "none",
            }}
          >
            <span style={{ color: "#C8102E" }}>S</span>B
          </a>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 28 }} className="hidden-mobile">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                  fontSize: 12,
                  fontWeight: activeHash === link.href ? 600 : 400,
                  color: activeHash === link.href ? "#171717" : "#77736D",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                  transition: "color 0.2s",
                  position: "relative",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#171717"; }}
                onMouseLeave={e => {
                  const a = e.currentTarget as HTMLAnchorElement;
                  a.style.color = activeHash === link.href ? "#171717" : "#77736D";
                }}
              >
                {link.label}
                {activeHash === link.href && (
                  <span
                    style={{
                      position: "absolute",
                      bottom: -4,
                      left: 0,
                      right: 0,
                      height: 1,
                      background: "#C8102E",
                    }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Resume CTA */}
          <div className="hidden-mobile">
            <a
              href={SOCIAL_LINKS.resume}
              aria-label="Download resume"
              style={{
                fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 600,
                color: "#C8102E",
                textDecoration: "none",
                border: "1px solid rgba(200,16,46,0.4)",
                padding: "8px 20px",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.background = "rgba(200,16,46,0.06)";
                a.style.borderColor = "#C8102E";
              }}
              onMouseLeave={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.background = "transparent";
                a.style.borderColor = "rgba(200,16,46,0.4)";
              }}
            >
              Resume
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="show-mobile"
            style={{
              background: "transparent",
              border: "none",
              color: "#171717",
              cursor: "pointer",
              padding: 4,
              display: "none",
            }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            style={{
              overflow: "hidden",
              background: "rgba(240,238,230,0.98)",
              backdropFilter: "blur(16px)",
              borderTop: "1px solid rgba(23,23,23,0.08)",
            }}
          >
            <nav style={{ padding: "12px 32px 24px", display: "flex", flexDirection: "column", gap: 2 }}>
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "#171717",
                    textDecoration: "none",
                    padding: "12px 0",
                    borderBottom: "1px solid rgba(23,23,23,0.06)",
                    transition: "color 0.2s",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SOCIAL_LINKS.resume}
                onClick={() => setMobileOpen(false)}
                style={{
                  marginTop: 16,
                  display: "block",
                  textAlign: "center",
                  fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                  fontSize: 11,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  color: "#C8102E",
                  textDecoration: "none",
                  border: "1px solid rgba(200,16,46,0.4)",
                  padding: "12px 24px",
                }}
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile   { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: block !important; }
        }
      `}</style>
    </header>
  );
}
