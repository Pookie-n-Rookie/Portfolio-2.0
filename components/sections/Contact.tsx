"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { COMMS, SUBJECT } from "@/data/portfolioData";
import { Copy, Check, ExternalLink } from "lucide-react";

const ANTON   = "var(--font-anton, 'Anton', sans-serif)";
const JAKARTA = "var(--font-jakarta, 'Plus Jakarta Sans', sans-serif)";
const MONO    = "var(--font-mono, 'JetBrains Mono', monospace)";

function CopyBtn({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const doCopy = () => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };
  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      borderTop: "1px dashed rgba(255,255,255,0.12)",
      padding: "clamp(12px, 1.8vh, 18px) 0",
    }}>
      <div>
        <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 5 }}>
          {label}
        </div>
        <div style={{ fontFamily: JAKARTA, fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)", color: "#FFFFFF" }}>
          {text}
        </div>
      </div>
      <button
        onClick={doCopy}
        style={{
          display: "flex", alignItems: "center", gap: 6,
          background: copied ? "rgba(255,255,255,0.1)" : "transparent",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: 6, padding: "7px 14px",
          fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em",
          color: copied ? "#FFFFFF" : "rgba(255,255,255,0.4)",
          cursor: "pointer", transition: "all 0.2s",
        }}
      >
        {copied ? <Check size={11} /> : <Copy size={11} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const socials = [
    { label: "GitHub", handle: `/${SUBJECT.handles.github}`, href: COMMS.github, icon: <ExternalLink size={12} /> },
    { label: "LinkedIn", handle: "Swarnendu Banerjee", href: "https://linkedin.com/in/swarnendu-banerjee", icon: <ExternalLink size={12} /> },
    { label: "LeetCode", handle: "Guardian · 2202★", href: "https://leetcode.com", icon: <ExternalLink size={12} /> },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        background: "#050505",
        padding: "clamp(72px, 10vh, 120px) clamp(20px, 6vw, 80px) clamp(48px, 8vh, 80px)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Massive heading */}
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{
          fontFamily: ANTON,
          fontSize: "clamp(72px, 16vw, 240px)",
          color: "#FFFFFF",
          lineHeight: 0.88,
          letterSpacing: "-0.02em",
          marginBottom: "clamp(48px, 8vh, 96px)",
        }}
      >
        LET&apos;S TALK
      </motion.h2>

      {/* 2-column layout */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "clamp(32px, 6vw, 80px)",
      }}>
        {/* Left: copy buttons */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 4 }}>
            Direct
          </div>
          <CopyBtn text={COMMS.email} label="Email" />
          <CopyBtn text={COMMS.phone} label="Phone" />
        </motion.div>

        {/* Right: social profiles */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 4 }}>
            Profiles
          </div>
          {socials.map(({ label, handle, href, icon }) => (
            <a
              key={label}
              href={href || undefined}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", justifyContent: "space-between", alignItems: "center",
                borderTop: "1px dashed rgba(255,255,255,0.12)",
                padding: "clamp(12px, 1.8vh, 18px) 0",
                textDecoration: "none",
                cursor: href ? "pointer" : "default",
              }}
              onMouseEnter={e => { if (href) (e.currentTarget as HTMLElement).style.opacity = "0.7"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
            >
              <div>
                <div style={{ fontFamily: JAKARTA, fontWeight: 600, fontSize: "clamp(0.9rem, 1.1vw, 1rem)", color: "#FFFFFF", marginBottom: 2 }}>
                  {label}
                </div>
                <div style={{ fontFamily: MONO, fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em" }}>
                  {handle}
                </div>
              </div>
              <span style={{ color: "rgba(255,255,255,0.3)" }}>{icon}</span>
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <div style={{
        borderTop: "1px dashed rgba(255,255,255,0.08)",
        marginTop: "clamp(48px, 8vh, 80px)",
        paddingTop: "clamp(20px, 3vh, 28px)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
          SWARNENDU BANERJEE · 2026
        </span>
        <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
          KOLKATA, INDIA
        </span>
      </div>

      <style>{`
        @media (max-width: 767px) {
          #contact .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
