"use client";

import { useState } from "react";
import { COMMS, SUBJECT } from "@/data/portfolioData";
import { Copy, Check, ExternalLink } from "lucide-react";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;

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
      background: "rgba(22,22,28,0.72)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 10, padding: "clamp(12px,1.5vw,16px)",
    }}>
      <div>
        <div style={{
          fontFamily: MONO, fontSize: 7, letterSpacing: "0.22em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.3)",
          marginBottom: 5,
        }}>
          {label}
        </div>
        <div style={{
          fontFamily: BODY, fontSize: "clamp(0.82rem,1.1vw,0.95rem)",
          color: "#F5F5F7", fontWeight: 400,
        }}>
          {text}
        </div>
      </div>
      <button
        onClick={handleCopy}
        style={{
          display: "flex", alignItems: "center", gap: 6,
          background: copied ? "rgba(16,185,129,0.1)" : "rgba(255,255,255,0.05)",
          border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.08)"}`,
          borderRadius: 7, padding: "7px 12px",
          cursor: "pointer",
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
          color: copied ? "#10B981" : "rgba(255,255,255,0.4)",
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

export function ContactApp() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sub  = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:${COMMS.email}?subject=${sub}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8,
    padding: "clamp(10px,1.2vw,14px)",
    fontFamily: BODY, fontSize: "clamp(0.8rem,1vw,0.9rem)",
    color: "#F5F5F7",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <div style={{ padding: "clamp(24px,3.5vw,52px)", maxWidth: 740, margin: "0 auto" }}>

      {/* Header */}
      <div style={{ marginBottom: "clamp(2rem,4vh,3rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.3em",
          textTransform: "uppercase", color: "rgba(245,158,11,0.8)",
          marginBottom: 10,
        }}>
          Direct Dispatch
        </div>
        <h2 style={{
          fontFamily: DISPLAY, fontWeight: 800,
          fontSize: "clamp(1.2rem,2.2vw,1.8rem)",
          letterSpacing: "-0.03em", color: "#F5F5F7",
        }}>
          Contact
        </h2>
      </div>

      {/* Quick contact */}
      <section style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: "clamp(2rem,4vh,3rem)" }}>
        <CopyButton text={COMMS.email}  label="Email" />
        <CopyButton text={COMMS.phone}  label="Phone" />
      </section>

      {/* Social links */}
      <section style={{ marginBottom: "clamp(2rem,4vh,3rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.3)",
          marginBottom: 12,
        }}>
          Profiles
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            { label: "GitHub",   handle: SUBJECT.handles.github,   href: COMMS.github,   real: true },
            { label: "LinkedIn", handle: SUBJECT.handles.linkedin,  href: COMMS.linkedin, real: false },
            { label: "LeetCode", handle: SUBJECT.handles.leetcode,  href: COMMS.leetcode, real: false },
          ].map(({ label, handle, href, real }) => (
            <a
              key={label}
              href={real ? href : undefined}
              target={real ? "_blank" : undefined}
              rel={real ? "noopener noreferrer" : undefined}
              style={{
                display: "inline-flex", alignItems: "center", gap: 7,
                background: "rgba(22,22,28,0.72)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 9, padding: "clamp(10px,1.2vw,14px) clamp(12px,1.5vw,18px)",
                textDecoration: "none",
                cursor: real ? "pointer" : "default",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={e => {
                if (real) {
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.14)";
                  (e.currentTarget as HTMLElement).style.background = "rgba(30,30,38,0.72)";
                }
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLElement).style.background = "rgba(22,22,28,0.72)";
              }}
            >
              <div>
                <div style={{
                  fontFamily: BODY, fontWeight: 500,
                  fontSize: "clamp(0.78rem,1vw,0.88rem)",
                  color: real ? "#F5F5F7" : "rgba(255,255,255,0.4)",
                }}>
                  {label}
                </div>
                <div style={{
                  fontFamily: MONO, fontSize: 8,
                  color: "rgba(255,255,255,0.3)", marginTop: 2,
                }}>
                  {handle}
                </div>
              </div>
              {real && <ExternalLink size={10} style={{ color: "rgba(255,255,255,0.3)", marginLeft: 2 }} />}
            </a>
          ))}
        </div>
      </section>

      {/* Message form */}
      <section style={{ paddingBottom: "clamp(2rem,4vh,3rem)" }}>
        <div style={{
          fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
          textTransform: "uppercase", color: "rgba(255,255,255,0.3)",
          marginBottom: 16,
        }}>
          Send a Message
        </div>

        {sent ? (
          <div style={{
            background: "rgba(16,185,129,0.08)",
            border: "1px solid rgba(16,185,129,0.25)",
            borderRadius: 10, padding: "clamp(16px,2vw,24px)",
            textAlign: "center",
          }}>
            <Check size={22} style={{ color: "#10B981", margin: "0 auto 10px" }} />
            <div style={{
              fontFamily: BODY, fontWeight: 500,
              fontSize: "clamp(0.9rem,1.2vw,1rem)",
              color: "#10B981",
            }}>
              Message dispatched
            </div>
            <div style={{
              fontFamily: MONO, fontSize: 9, color: "rgba(16,185,129,0.6)", marginTop: 6,
            }}>
              Your mail client opened — confirm to send.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input
              required
              placeholder="Your Name"
              value={form.name}
              onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              style={inputStyle}
              onFocus={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            />
            <input
              required
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
              style={inputStyle}
              onFocus={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            />
            <textarea
              required
              rows={5}
              placeholder="Your message..."
              value={form.message}
              onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              style={{ ...inputStyle, resize: "vertical", minHeight: 120 }}
              onFocus={e => { e.currentTarget.style.borderColor = "rgba(59,130,246,0.4)"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; }}
            />
            <button
              type="submit"
              style={{
                background: "#3B82F6",
                border: "none", borderRadius: 8,
                padding: "clamp(10px,1.2vw,14px)",
                fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
                textTransform: "uppercase", color: "#F5F5F7", fontWeight: 600,
                cursor: "pointer",
                transition: "background 0.2s, transform 0.1s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#2563EB"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#3B82F6"; }}
              onMouseDown={e => { e.currentTarget.style.transform = "scale(0.98)"; }}
              onMouseUp={e => { e.currentTarget.style.transform = "scale(1)"; }}
            >
              Send Message
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
