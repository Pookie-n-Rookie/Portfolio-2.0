"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { COMMS, SUBJECT } from "@/data/portfolioData";
import { Copy, Check, ExternalLink, Code } from "lucide-react";

const DISPLAY = `var(--font-manrope, 'Manrope', sans-serif)`;
const BODY    = `var(--font-space, 'Space Grotesk', sans-serif)`;
const MONO    = `var(--font-mono-var, 'Courier New', monospace)`;

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div style={{
      display: "flex", justifyContent: "space-between", alignItems: "center",
      background: "rgba(240,238,230,0.04)",
      border: "1px solid rgba(240,238,230,0.08)",
      borderRadius: 10, padding: "clamp(12px,1.5vw,16px)",
    }}>
      <div>
        <div style={{
          fontFamily: MONO, fontSize: 7, letterSpacing: "0.22em",
          textTransform: "uppercase", color: "rgba(240,238,230,0.3)",
          marginBottom: 5,
        }}>
          {label}
        </div>
        <div style={{
          fontFamily: BODY, fontSize: "clamp(0.82rem,1.1vw,0.95rem)",
          color: "#F0EEE6", fontWeight: 400,
        }}>
          {text}
        </div>
      </div>
      <button
        onClick={handleCopy}
        style={{
          display: "flex", alignItems: "center", gap: 6,
          background: copied ? "rgba(200,16,46,0.1)" : "rgba(240,238,230,0.05)",
          border: `1px solid ${copied ? "rgba(200,16,46,0.3)" : "rgba(240,238,230,0.08)"}`,
          borderRadius: 7, padding: "7px 12px",
          cursor: "pointer",
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
          color: copied ? "#C8102E" : "rgba(240,238,230,0.4)",
          transition: "all 0.2s",
          flexShrink: 0,
        }}
      >
        {copied ? <Check size={11} /> : <Copy size={11} />}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

type SocialItem = {
  label: string;
  handle: string;
  href: string | undefined;
  real: boolean;
  icon: React.ReactNode;
};

export function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sub  = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:${COMMS.email}?subject=${sub}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const socials: SocialItem[] = [
    { label: "GitHub",   handle: `/${SUBJECT.handles.github}`,    href: COMMS.github,    real: true,  icon: <ExternalLink size={12} /> },
    { label: "LinkedIn", handle: SUBJECT.handles.linkedin,         href: COMMS.linkedin !== "#" ? COMMS.linkedin : undefined, real: COMMS.linkedin !== "#", icon: <ExternalLink size={12} /> },
    { label: "LeetCode", handle: SUBJECT.handles.leetcode,         href: COMMS.leetcode !== "#" ? COMMS.leetcode : undefined, real: COMMS.leetcode !== "#", icon: <Code size={12} /> },
  ];

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(240,238,230,0.04)",
    border: "1px solid rgba(240,238,230,0.1)",
    borderRadius: 8,
    padding: "clamp(10px,1.2vw,14px)",
    fontFamily: BODY,
    fontSize: "clamp(0.82rem,1vw,0.92rem)",
    color: "#F0EEE6",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#171717",
      padding: "clamp(60px,8vh,100px) clamp(28px,5vw,72px) clamp(80px,10vh,120px)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Converging timeline visual — lines narrowing to a point */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "30%", pointerEvents: "none", overflow: "hidden" }}>
        <svg viewBox="0 0 1200 240" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
          <line x1="0" y1="0" x2="600" y2="240" stroke="rgba(200,16,46,0.08)" strokeWidth="1" />
          <line x1="1200" y1="0" x2="600" y2="240" stroke="rgba(200,16,46,0.08)" strokeWidth="1" />
          <line x1="300" y1="0" x2="600" y2="240" stroke="rgba(200,16,46,0.05)" strokeWidth="1" />
          <line x1="900" y1="0" x2="600" y2="240" stroke="rgba(200,16,46,0.05)" strokeWidth="1" />
          <circle cx="600" cy="240" r="4" fill="rgba(200,16,46,0.4)" />
        </svg>
      </div>

      {/* Ambient bottom glow */}
      <div style={{
        position: "absolute",
        bottom: 0, left: "30%",
        width: "40%", height: "35%",
        background: "radial-gradient(ellipse at bottom center, rgba(200,16,46,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <FadeIn>
        <div style={{
          fontFamily: MONO, fontSize: "clamp(8px,1vw,10px)",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "rgba(200,16,46,0.6)", marginBottom: 14,
        }}>
          06 — Next Chapter
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(2rem,4.5vw,5.5rem)",
          letterSpacing: "-0.045em", color: "#F0EEE6",
          lineHeight: 1, maxWidth: "20ch",
          marginBottom: "clamp(2.5rem,5vh,4.5rem)",
        }}>
          THE NEXT CHAPTER IS YOURS TO EXPLORE.
        </h2>
      </FadeIn>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(24px,4vw,56px);
          max-width: 900px;
        }
        @media (max-width: 767px) { .contact-grid { grid-template-columns: 1fr; } }
      `}</style>

      <div className="contact-grid">
        {/* Left: quick contact + socials */}
        <div>
          <FadeIn delay={0.06}>
            <div style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
              textTransform: "uppercase", color: "rgba(240,238,230,0.3)",
              marginBottom: 12,
            }}>
              Direct
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: "clamp(1.5rem,3vh,2.5rem)" }}>
              <CopyButton text={COMMS.email} label="Email" />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
              textTransform: "uppercase", color: "rgba(240,238,230,0.3)",
              marginBottom: 12,
            }}>
              Profiles
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: "clamp(1.5rem,3vh,2.5rem)" }}>
              {socials.map(({ label, handle, href, real, icon }) => (
                <a
                  key={label}
                  href={real ? href : undefined}
                  target={real ? "_blank" : undefined}
                  rel={real ? "noopener noreferrer" : undefined}
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    background: "rgba(240,238,230,0.04)",
                    border: "1px solid rgba(240,238,230,0.08)",
                    borderRadius: 10,
                    padding: "clamp(12px,1.5vw,16px)",
                    textDecoration: "none",
                    cursor: real ? "pointer" : "default",
                    transition: "border-color 0.2s, background 0.2s",
                  }}
                  onMouseEnter={e => {
                    if (real) {
                      (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,16,46,0.25)";
                      (e.currentTarget as HTMLElement).style.background = "rgba(200,16,46,0.04)";
                    }
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,238,230,0.08)";
                    (e.currentTarget as HTMLElement).style.background = "rgba(240,238,230,0.04)";
                  }}
                >
                  <div>
                    <div style={{
                      fontFamily: BODY, fontWeight: 500,
                      fontSize: "clamp(0.78rem,1vw,0.88rem)",
                      color: real ? "#F0EEE6" : "rgba(240,238,230,0.35)",
                    }}>
                      {label}
                    </div>
                    <div style={{ fontFamily: MONO, fontSize: 8, color: "rgba(240,238,230,0.3)", marginTop: 2 }}>
                      {handle}
                    </div>
                  </div>
                  {real && <span style={{ color: "rgba(200,16,46,0.5)" }}>{icon}</span>}
                </a>
              ))}
            </div>
          </FadeIn>

          {/* SB signature */}
          <FadeIn delay={0.14}>
            <div style={{
              fontFamily: DISPLAY,
              fontWeight: 800,
              fontSize: "clamp(2.5rem,4vw,4.5rem)",
              letterSpacing: "-0.055em",
              color: "rgba(200,16,46,0.2)",
              lineHeight: 1,
              marginTop: "clamp(1.5rem,3vh,2.5rem)",
              userSelect: "none",
            }}>
              SB
            </div>
            <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.18em", color: "rgba(240,238,230,0.2)", marginTop: 6 }}>
              SWARNENDU BANERJEE · {new Date().getFullYear()}
            </div>
          </FadeIn>
        </div>

        {/* Right: message form */}
        <FadeIn delay={0.08}>
          <div style={{
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
            textTransform: "uppercase", color: "rgba(240,238,230,0.3)",
            marginBottom: 16,
          }}>
            Send a Message
          </div>

          {sent ? (
            <div style={{
              background: "rgba(200,16,46,0.08)",
              border: "1px solid rgba(200,16,46,0.25)",
              borderRadius: 10, padding: "clamp(16px,2vw,24px)",
              textAlign: "center",
            }}>
              <Check size={22} style={{ color: "#C8102E", margin: "0 auto 10px", display: "block" }} />
              <div style={{ fontFamily: BODY, fontWeight: 500, fontSize: "clamp(0.9rem,1.2vw,1rem)", color: "#C8102E" }}>
                Message dispatched
              </div>
              <div style={{ fontFamily: MONO, fontSize: 9, color: "rgba(200,16,46,0.5)", marginTop: 6 }}>
                Your mail client opened — confirm to send.
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <input
                required
                placeholder="Your Name"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = "rgba(200,16,46,0.4)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(240,238,230,0.1)"; }}
              />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                style={inputStyle}
                onFocus={e => { e.currentTarget.style.borderColor = "rgba(200,16,46,0.4)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(240,238,230,0.1)"; }}
              />
              <textarea
                required
                rows={5}
                placeholder="Your message..."
                value={form.message}
                onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
                onFocus={e => { e.currentTarget.style.borderColor = "rgba(200,16,46,0.4)"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(240,238,230,0.1)"; }}
              />
              <button
                type="submit"
                style={{
                  background: "#C8102E",
                  border: "none", borderRadius: 8,
                  padding: "clamp(10px,1.2vw,14px)",
                  fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
                  textTransform: "uppercase", color: "#F0EEE6", fontWeight: 600,
                  cursor: "pointer",
                  transition: "opacity 0.2s, transform 0.1s",
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
                onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; }}
                onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
              >
                Send Message
              </button>
            </form>
          )}
        </FadeIn>
      </div>
    </div>
  );
}
