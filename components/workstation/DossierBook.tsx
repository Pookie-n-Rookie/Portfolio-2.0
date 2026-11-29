"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X, Mail, Phone, GitFork } from "lucide-react";
import {
  DESKTOP_ICONS, SUBJECT, FIELD_OPS, CASE_FILES, ARSENAL, COMMS,
  type SectionId,
} from "@/data/portfolioData";

const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

/* ── Metric stamp ── */
function Stamp({ value, sub }: { value: string; sub?: string }) {
  return (
    <div style={{
      display: "inline-flex", flexDirection: "column", alignItems: "center",
      border: "1px solid rgba(255,42,84,0.35)",
      padding: "8px 14px", gap: 2,
    }}>
      <span style={{ fontFamily: MONO, fontSize: "clamp(1rem,2.5vw,1.4rem)", fontWeight: 700, color: "#FF2A54", letterSpacing: "-0.02em" }}>
        {value}
      </span>
      {sub && (
        <span style={{ fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,42,84,0.5)" }}>
          {sub}
        </span>
      )}
    </div>
  );
}

/* ── Redaction bar ── */
function Redacted({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <span
      style={{
        display: "inline-block", position: "relative",
        background: revealed ? "transparent" : "rgba(244,244,240,0.9)",
        color: revealed ? "rgba(16,185,129,0.85)" : "transparent",
        padding: revealed ? "0 2px" : "0 6px",
        transition: "all 0.3s",
        cursor: "none",
        fontFamily: MONO, fontSize: "inherit",
      }}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
    >
      {children}
    </span>
  );
}

/* ── Evidence card ── */
function EvidenceCard({ title, children, tilt = 0, stamp }: {
  title: string; children: ReactNode; tilt?: number; stamp?: ReactNode;
}) {
  return (
    <motion.div
      data-evidence-card
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      style={{
        border: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(14,14,17,0.8)",
        backdropFilter: "blur(12px)",
        padding: "clamp(16px,2vw,22px)",
        rotate: `${tilt}deg`,
        position: "relative",
        transition: "rotate 0.3s, box-shadow 0.3s",
      }}
      whileHover={{ rotate: 0, boxShadow: "0 16px 48px rgba(0,0,0,0.6)" }}
    >
      {/* Pin */}
      <div style={{
        position: "absolute", top: -5, left: 20,
        width: 10, height: 10, borderRadius: "50%",
        background: "#FF2A54",
        boxShadow: "0 2px 8px rgba(255,42,84,0.4)",
      }} />
      <div style={{
        fontFamily: MONO, fontSize: 8, letterSpacing: "0.18em",
        textTransform: "uppercase", color: "rgba(255,42,84,0.5)",
        marginBottom: 10,
      }}>
        {title}
      </div>
      {children}
      {stamp && <div style={{ marginTop: 14 }}>{stamp}</div>}
    </motion.div>
  );
}

/* ── Connector SVG thread ── */
function Thread() {
  return (
    <svg width="100%" height="40" style={{ overflow: "visible", pointerEvents: "none" }}>
      <line
        x1="10%" y1="20" x2="90%" y2="20"
        stroke="rgba(255,42,84,0.25)" strokeWidth="1"
        strokeDasharray="4 4"
      />
      <circle cx="10%" cy="20" r="2.5" fill="rgba(255,42,84,0.4)" />
      <circle cx="90%" cy="20" r="2.5" fill="rgba(255,42,84,0.4)" />
    </svg>
  );
}

/* ── TAG pill ── */
function Tag({ label }: { label: string }) {
  return (
    <span style={{
      fontFamily: MONO, fontSize: 7.5, letterSpacing: "0.12em",
      textTransform: "uppercase", color: "rgba(244,244,240,0.3)",
      border: "1px solid rgba(255,255,255,0.07)", padding: "2px 8px",
    }}>
      {label}
    </span>
  );
}

/* ═══════════════════════════════
   SECTION CONTENT RENDERERS
═══════════════════════════════ */

function SubjectSection({ uvMode }: { uvMode: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <EvidenceCard title="Identity" tilt={-0.8}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.1rem,2.5vw,1.6rem)", color: "#F4F4F0", letterSpacing: "-0.02em", marginBottom: 8 }}>
          {SUBJECT.name}
        </div>
        <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em", color: "rgba(138,138,147,0.7)", marginBottom: 6 }}>
          {SUBJECT.base}
        </div>
        {SUBJECT.bio.map((p, i) => (
          <p key={i} style={{ fontFamily: BODY, fontSize: "clamp(12px,0.95vw,13px)", color: "rgba(244,244,240,0.45)", lineHeight: 1.75, margin: "0 0 8px" }}>{p}</p>
        ))}
        {uvMode && (
          <div style={{ marginTop: 10, fontFamily: MONO, fontSize: 9, color: "rgba(16,185,129,0.8)", letterSpacing: "0.1em" }}>
            // {SUBJECT.uvNotes[0]}
          </div>
        )}
      </EvidenceCard>

      <Thread />

      <EvidenceCard title="Education" tilt={0.6}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontSize: "clamp(0.9rem,1.5vw,1.1rem)", color: "#F4F4F0", marginBottom: 4 }}>
          {SUBJECT.education.degree}
        </div>
        <div style={{ fontFamily: BODY, fontSize: 13, color: "rgba(244,244,240,0.5)", marginBottom: 4 }}>
          {SUBJECT.education.institution}
        </div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 10 }}>
          <span style={{ fontFamily: MONO, fontSize: 9, color: "rgba(244,244,240,0.3)" }}>{SUBJECT.education.period}</span>
          <span style={{ fontFamily: MONO, fontSize: 9, color: "#FF2A54" }}>CGPA {SUBJECT.education.cgpa}</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {SUBJECT.education.coursework.map(c => <Tag key={c} label={c} />)}
        </div>
        {uvMode && (
          <div style={{ marginTop: 10, fontFamily: MONO, fontSize: 9, color: "rgba(16,185,129,0.8)", letterSpacing: "0.1em" }}>
            // {SUBJECT.uvNotes[1]}
          </div>
        )}
      </EvidenceCard>

      <EvidenceCard title="Positions of Responsibility" tilt={-0.5}>
        {SUBJECT.leadership.map(l => (
          <div key={l.org} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div>
              <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 13, color: "rgba(244,244,240,0.75)" }}>{l.role}</div>
              <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "rgba(138,138,147,0.6)" }}>{l.org}</div>
            </div>
            <span style={{
              fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em", textTransform: "uppercase",
              color: l.status === "Current" ? "#10B981" : "rgba(138,138,147,0.4)",
              border: `1px solid ${l.status === "Current" ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.06)"}`,
              padding: "2px 8px", flexShrink: 0, marginLeft: 10,
            }}>
              {l.status}
            </span>
          </div>
        ))}
      </EvidenceCard>
    </div>
  );
}

function FieldOpsSection({ uvMode }: { uvMode: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {FIELD_OPS.map((op, i) => (
        <EvidenceCard key={op.id} title={op.role} tilt={i % 2 === 0 ? -0.7 : 0.9}
          stamp={
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
              {op.stamps.map(s => <Stamp key={s} value={s} />)}
            </div>
          }
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
            <span style={{
              fontFamily: BODY, fontWeight: 600, fontSize: 14,
              color: "#FF2A54", border: "1px solid rgba(255,42,84,0.3)",
              borderRadius: 20, padding: "3px 14px",
            }}>{op.company}</span>
            <span style={{ fontFamily: MONO, fontSize: 9, color: "rgba(244,244,240,0.3)" }}>{op.period}</span>
            <span style={{ fontFamily: MONO, fontSize: 8, color: "rgba(138,138,147,0.4)" }}>{op.location}</span>
          </div>
          <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em", color: "rgba(138,138,147,0.5)", marginBottom: 10 }}>{op.division}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 12 }}>
            {op.points.map((pt, j) => (
              <p key={j} style={{
                fontFamily: BODY, fontSize: "clamp(12px,0.9vw,13px)",
                color: "rgba(244,244,240,0.35)", lineHeight: 1.75,
                margin: 0, paddingLeft: 12,
                borderLeft: "1px solid rgba(255,42,84,0.15)",
              }}>{pt}</p>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 10 }}>
            {op.tags.map(t => <Tag key={t} label={t} />)}
          </div>
          {uvMode && (
            <div style={{ marginTop: 8, padding: "6px 10px", border: "1px solid rgba(16,185,129,0.2)", fontFamily: MONO, fontSize: 8, color: "rgba(16,185,129,0.75)", letterSpacing: "0.1em" }}>
              // UV: {op.uvNote}
            </div>
          )}
        </EvidenceCard>
      ))}
    </div>
  );
}

function CaseFilesSection({ uvMode }: { uvMode: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {CASE_FILES.map((c, i) => (
        <EvidenceCard key={c.id} title={c.caseNum} tilt={i % 2 === 0 ? -0.6 : 0.5}
          stamp={
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {c.stamps.map(s => <Stamp key={s} value={s} />)}
            </div>
          }
        >
          <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1rem,2vw,1.3rem)", color: "#F4F4F0", letterSpacing: "-0.02em", marginBottom: 4 }}>{c.title}</div>
          <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,42,84,0.5)", marginBottom: 8 }}>{c.category}</div>
          <p style={{ fontFamily: BODY, fontSize: "clamp(12px,0.9vw,13px)", color: "rgba(244,244,240,0.35)", lineHeight: 1.75, margin: "0 0 10px" }}>{c.description}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 12 }}>
            {c.stack.map(s => <Tag key={s} label={s} />)}
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <a href={c.github} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(244,244,240,0.3)", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#F4F4F0"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(244,244,240,0.3)"; }}
            >
              <GitFork size={10} /> Source
            </a>
            {c.demo && (
              <a href={c.demo} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,42,84,0.6)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#FF2A54"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,42,84,0.6)"; }}
              >
                <ExternalLink size={10} /> Live
              </a>
            )}
          </div>
          {uvMode && (
            <div style={{ marginTop: 10, fontFamily: MONO, fontSize: 8, color: "rgba(16,185,129,0.75)", letterSpacing: "0.1em" }}>
              // UV: {c.uvNote}
            </div>
          )}
        </EvidenceCard>
      ))}
    </div>
  );
}

function ArsenalSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <EvidenceCard title="Technical Arsenal" tilt={-0.5}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {ARSENAL.skills.map(skill => (
            <div key={skill.category}>
              <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,42,84,0.5)", marginBottom: 7 }}>{skill.category}</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {skill.items.map(item => (
                  <span key={item} style={{
                    fontFamily: BODY, fontSize: "clamp(11px,0.85vw,12px)",
                    color: "rgba(244,244,240,0.6)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    padding: "3px 10px",
                  }}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </EvidenceCard>

      <Thread />

      <EvidenceCard title="Commendations Board" tilt={0.7}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {ARSENAL.achievements.map(ach => (
            <div key={ach.title} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <Stamp value={ach.stamp} />
              <div>
                <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 13, color: "rgba(244,244,240,0.75)" }}>{ach.title}</div>
                <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em", color: "rgba(138,138,147,0.5)", marginTop: 2 }}>{ach.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </EvidenceCard>
    </div>
  );
}

function CommsSection() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <EvidenceCard title="Encrypted Dispatch — 05_COMMS.enc" tilt={-0.4}>
        <div style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: "clamp(1.1rem,2.5vw,1.5rem)", color: "#F4F4F0", letterSpacing: "-0.02em", marginBottom: 20 }}>
          Let&apos;s build something<br />
          <span style={{ color: "#FF2A54" }}>meaningful.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <a href={`mailto:${COMMS.email}`} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 10, color: "rgba(244,244,240,0.5)", textDecoration: "none", letterSpacing: "0.08em", transition: "color 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#F4F4F0"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(244,244,240,0.5)"; }}
          >
            <Mail size={13} style={{ color: "#FF2A54" }} /> {COMMS.email}
          </a>
          <a href={`tel:${COMMS.phone}`} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 10, color: "rgba(244,244,240,0.35)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(244,244,240,0.6)"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(244,244,240,0.35)"; }}
          >
            <Phone size={13} style={{ color: "#FF2A54" }} /> {COMMS.phone}
          </a>
        </div>
        <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
          {[
            { label: "GitHub // Pookie-n-Rookie", href: COMMS.github },
            { label: "LinkedIn",  href: COMMS.linkedin },
            { label: "LeetCode // Guardian", href: COMMS.leetcode },
          ].map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase",
              color: "rgba(255,42,84,0.6)", textDecoration: "none",
              border: "1px solid rgba(255,42,84,0.2)", padding: "5px 12px",
              transition: "all 0.2s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,42,84,0.5)"; (e.currentTarget as HTMLAnchorElement).style.color = "#FF2A54"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,42,84,0.2)"; (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,42,84,0.6)"; }}
            >
              {l.label}
            </a>
          ))}
        </div>
      </EvidenceCard>

      <EvidenceCard title="Hidden Annotation" tilt={0.8}>
        <p style={{ fontFamily: BODY, fontSize: 13, color: "rgba(244,244,240,0.4)", lineHeight: 1.8, margin: 0 }}>
          Interested in AI-driven systems, incident orchestration, infrastructure engineering,
          or anything at the edge of <Redacted>agentic AI and production systems</Redacted>.
          I&apos;d love to <Redacted>discuss, build, and ship</Redacted> together.
        </p>
        <p style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em", color: "rgba(138,138,147,0.3)", marginTop: 10 }}>
          Hover redacted bars to reveal.
        </p>
      </EvidenceCard>
    </div>
  );
}

/* ═══════════════════════════════
   MAIN DOSSIER BOOK
═══════════════════════════════ */

const SECTION_RENDERERS: Record<SectionId, (uv: boolean) => ReactNode> = {
  subject:   (uv) => <SubjectSection uvMode={uv} />,
  fieldops:  (uv) => <FieldOpsSection uvMode={uv} />,
  casefiles: (uv) => <CaseFilesSection uvMode={uv} />,
  arsenal:   ()   => <ArsenalSection />,
  comms:     ()   => <CommsSection />,
};

interface DossierBookProps {
  sectionId: SectionId;
  onClose: () => void;
  onSectionChange: (id: SectionId) => void;
  uvMode: boolean;
}

export function DossierBook({ sectionId, onClose, onSectionChange, uvMode }: DossierBookProps) {
  const current = DESKTOP_ICONS.find(i => i.id === sectionId)!;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      style={{
        position: "fixed", inset: 0, top: 36, zIndex: 40,
        background: "rgba(7,7,8,0.75)",
        backdropFilter: "blur(4px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "clamp(1rem,3vw,2rem)",
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ scale: 0.96, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 16 }}
        transition={{ duration: 0.35, ease: EASE }}
        style={{
          width: "100%", maxWidth: 1100,
          height: "clamp(500px,80vh,820px)",
          background: "rgba(12,12,15,0.98)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex", position: "relative",
          overflow: "hidden",
          boxShadow: "0 48px 120px rgba(0,0,0,0.9)",
        }}
      >
        {/* ── LEFT — Navigation page ── */}
        <div style={{
          width: "clamp(180px,22%,240px)", flexShrink: 0,
          borderRight: "1px solid rgba(255,255,255,0.05)",
          display: "flex", flexDirection: "column",
          background: "rgba(8,8,10,0.6)",
          padding: "clamp(16px,2vw,24px) 0",
        }}>
          {/* File header */}
          <div style={{ padding: "0 clamp(14px,1.8vw,20px) 20px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ fontFamily: MONO, fontSize: 7, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,42,84,0.4)", marginBottom: 6 }}>
              Active Dossier
            </div>
            <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "rgba(244,244,240,0.5)", wordBreak: "break-all" }}>
              {current.fileId}
            </div>
          </div>

          {/* Section list */}
          <nav style={{ flex: 1, padding: "16px 0" }}>
            {DESKTOP_ICONS.map(icon => (
              <button
                key={icon.id}
                onClick={() => onSectionChange(icon.id)}
                style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 10,
                  padding: "10px clamp(14px,1.8vw,20px)",
                  background: sectionId === icon.id ? "rgba(255,42,84,0.07)" : "transparent",
                  borderLeft: `2px solid ${sectionId === icon.id ? "#FF2A54" : "transparent"}`,
                  border: "none", cursor: "none", textAlign: "left",
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={e => { if (sectionId !== icon.id) (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.03)"; }}
                onMouseLeave={e => { if (sectionId !== icon.id) (e.currentTarget as HTMLButtonElement).style.background = "transparent"; }}
              >
                <span style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em", color: sectionId === icon.id ? "rgba(255,42,84,0.7)" : "rgba(138,138,147,0.4)" }}>
                  {icon.index}
                </span>
                <div>
                  <div style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", color: sectionId === icon.id ? "rgba(244,244,240,0.75)" : "rgba(138,138,147,0.5)" }}>
                    {icon.label}
                  </div>
                </div>
              </button>
            ))}
          </nav>

          {/* Footer */}
          <div style={{ padding: "0 clamp(14px,1.8vw,20px)", borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: 14 }}>
            <div style={{ fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em", color: "rgba(138,138,147,0.3)" }}>
              DOSSIER // SB-378
            </div>
          </div>
        </div>

        {/* ── CENTER SPINE ── */}
        <div style={{
          width: 1, background: "linear-gradient(to bottom, transparent, rgba(255,42,84,0.15) 30%, rgba(255,42,84,0.15) 70%, transparent)",
          flexShrink: 0,
        }} />

        {/* ── RIGHT — Content page ── */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Content header */}
          <div style={{
            padding: "clamp(14px,2vw,20px) clamp(16px,2.5vw,28px)",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            flexShrink: 0,
          }}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: 7, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,42,84,0.4)", marginBottom: 4 }}>
                {current.index} / {current.label}
              </div>
              <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em", color: "rgba(138,138,147,0.5)" }}>
                {current.meta}
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                background: "transparent", border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.3)", cursor: "none", padding: "5px 8px",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,42,84,0.4)"; e.currentTarget.style.color = "rgba(255,42,84,0.7)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
            >
              <X size={12} />
            </button>
          </div>

          {/* Scrollable content */}
          <div style={{ flex: 1, overflowY: "auto", padding: "clamp(16px,2.5vw,28px)" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={sectionId}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                {SECTION_RENDERERS[sectionId](uvMode)}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── RIGHT EDGE INDEX TABS ── */}
        <div style={{
          position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)",
          display: "flex", flexDirection: "column", gap: 2,
        }}>
          {DESKTOP_ICONS.map(icon => (
            <button
              key={icon.id}
              onClick={() => onSectionChange(icon.id)}
              style={{
                writingMode: "vertical-rl", textOrientation: "mixed",
                fontFamily: MONO, fontSize: 7, letterSpacing: "0.14em",
                textTransform: "uppercase",
                background: sectionId === icon.id ? "rgba(255,42,84,0.15)" : "rgba(14,14,17,0.8)",
                color: sectionId === icon.id ? "#FF2A54" : "rgba(138,138,147,0.3)",
                border: `1px solid ${sectionId === icon.id ? "rgba(255,42,84,0.3)" : "rgba(255,255,255,0.05)"}`,
                padding: "10px 4px", cursor: "none",
                transition: "all 0.2s",
              }}
            >
              {icon.index}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
