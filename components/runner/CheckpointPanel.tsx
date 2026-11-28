"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, FileText, ExternalLink } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

const EASE = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

interface Props {
  checkpoint: number | null; // 0–5
  onClose: () => void;
}

export function CheckpointPanel({ checkpoint, onClose }: Props) {
  return (
    <AnimatePresence>
      {checkpoint !== null && (
        <motion.div
          key={checkpoint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "clamp(0.75rem, 3vw, 2rem)",
          }}
        >
          {/* Backdrop */}
          <div
            onClick={onClose}
            style={{
              position: "absolute", inset: 0,
              backdropFilter: "blur(16px)",
              background: "rgba(4,6,14,0.78)",
            }}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative", zIndex: 1,
              width: "100%", maxWidth: 700,
              maxHeight: "84vh", overflowY: "auto",
              background: "rgba(8,10,22,0.97)",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(24px)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)",
              padding: "clamp(1.25rem, 4vw, 2.5rem)",
            }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              style={{
                position: "absolute", top: "1.25rem", right: "1.25rem",
                background: "none", border: "none", cursor: "pointer",
                color: "rgba(255,255,255,0.22)",
                transition: "color 0.2s",
                padding: "0.25rem",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.7)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.22)")}
              aria-label="Close"
            >
              <X size={16} />
            </button>

            {/* Content by checkpoint */}
            {checkpoint === 0 && <AboutContent />}
            {checkpoint === 1 && <SkillsContent />}
            {checkpoint === 2 && <ProjectsContent />}
            {checkpoint === 3 && <ExperienceContent />}
            {checkpoint === 4 && <AchievementsContent />}
            {checkpoint === 5 && <ContactContent />}

            {/* Continue */}
            <div style={{ marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <button
                onClick={onClose}
                style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                  letterSpacing: "0.18em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.5)", background: "none",
                  border: "1px solid rgba(255,255,255,0.1)", cursor: "pointer",
                  padding: "0.6rem 1.4rem", transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  const b = e.currentTarget as HTMLButtonElement;
                  b.style.color = "rgba(255,255,255,0.9)";
                  b.style.borderColor = "rgba(255,255,255,0.3)";
                }}
                onMouseLeave={(e) => {
                  const b = e.currentTarget as HTMLButtonElement;
                  b.style.color = "rgba(255,255,255,0.5)";
                  b.style.borderColor = "rgba(255,255,255,0.1)";
                }}
              >
                Continue Running →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Shared primitives ── */
function PanelLabel({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: "var(--font-mono)", fontSize: "0.6rem",
      letterSpacing: "0.22em", textTransform: "uppercase",
      color: "rgba(129,140,248,0.5)", marginBottom: "0.5rem",
    }}>
      {children}
    </p>
  );
}

function PanelTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontSize: "clamp(1.3rem, 3vw, 2rem)", fontWeight: 700,
      color: "rgba(255,255,255,0.88)", letterSpacing: "-0.02em",
      marginBottom: "1.5rem", lineHeight: 1.1,
    }}>
      {children}
    </h2>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontFamily: "var(--font-mono)", fontSize: "0.65rem",
      letterSpacing: "0.1em", color: "rgba(255,255,255,0.35)",
      border: "1px solid rgba(255,255,255,0.08)",
      padding: "0.2rem 0.55rem", display: "inline-block",
    }}>
      {children}
    </span>
  );
}

/* ── Checkpoint 0: About ── */
function AboutContent() {
  return (
    <>
      <PanelLabel>Checkpoint 01</PanelLabel>
      <PanelTitle>About</PanelTitle>
      <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
        <div>
          <p style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "0.5rem" }}>Introduction</p>
          <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
            Computer Science undergraduate passionate about engineering elegant solutions.
            Bridging the intersection of software engineering, artificial intelligence and systems design.
          </p>
        </div>
        <div>
          <p style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "0.75rem" }}>Education</p>
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", padding: "0.875rem" }}>
            <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "rgba(255,255,255,0.75)" }}>B.Tech — Computer Science</p>
            <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "0.25rem" }}>Your University Name</p>
            <p style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.22)", marginTop: "0.5rem" }}>Expected — Month 20XX</p>
          </div>
        </div>
        <div>
          <p style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: "0.75rem" }}>Interests</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {["Software Engineering", "Artificial Intelligence", "Systems Design", "Algorithms & DSA", "Open Source"].map(i => <Tag key={i}>{i}</Tag>)}
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Checkpoint 1: Skills ── */
function SkillsContent() {
  const categories = [
    { label: "Languages", items: ["Python", "C++", "Java", "TypeScript", "JavaScript"] },
    { label: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Three.js"] },
    { label: "Backend", items: ["Node.js", "FastAPI", "Spring Boot", "REST APIs"] },
    { label: "AI / ML", items: ["PyTorch", "TensorFlow", "scikit-learn", "LLM Integration"] },
    { label: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Redis"] },
    { label: "Tools", items: ["Git", "Docker", "Linux", "VS Code", "Figma"] },
  ];

  return (
    <>
      <PanelLabel>Checkpoint 02</PanelLabel>
      <PanelTitle>Technical Skills</PanelTitle>
      <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))" }}>
        {categories.map((cat) => (
          <div key={cat.label}>
            <p style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(129,140,248,0.5)", marginBottom: "0.6rem" }}>
              {cat.label}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {cat.items.map((item) => (
                <span
                  key={item}
                  style={{
                    fontSize: "0.75rem", color: "rgba(255,255,255,0.6)",
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
                    padding: "0.2rem 0.6rem",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Checkpoint 2: Projects ── */
const PROJECTS = [
  { id: 1, title: "Project Title", desc: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["Python", "React", "PostgreSQL"] },
  { id: 2, title: "Project Title", desc: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["Next.js", "TypeScript", "Tailwind"] },
  { id: 3, title: "Project Title", desc: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["PyTorch", "FastAPI", "Docker"] },
  { id: 4, title: "Project Title", desc: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["C++", "Algorithms"] },
  { id: 5, title: "Project Title", desc: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["Java", "Spring Boot", "MySQL"] },
  { id: 6, title: "Project Title", desc: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["React", "Node.js", "MongoDB"] },
];

function ProjectsContent() {
  return (
    <>
      <PanelLabel>Checkpoint 03</PanelLabel>
      <PanelTitle>Projects</PanelTitle>
      <div style={{ display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
        {PROJECTS.map((p) => (
          <div
            key={p.id}
            style={{
              background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)",
              overflow: "hidden",
            }}
          >
            {/* Image placeholder */}
            <div
              style={{
                width: "100%", aspectRatio: "16/9",
                background: "rgba(255,255,255,0.03)",
                display: "flex", alignItems: "center", justifyContent: "center",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                position: "relative",
              }}
            >
              {/* Corner marks */}
              {[["0 0", "top-2 left-2 border-t border-l"], ["0 0", "top-2 right-2 border-t border-r"],
                ["0 0", "bottom-2 left-2 border-b border-l"], ["0 0", "bottom-2 right-2 border-b border-r"]].map((_, i) => (
                <div key={i} className={`absolute w-3 h-3 border-white/[0.1] ${["top-2 left-2 border-t border-l","top-2 right-2 border-t border-r","bottom-2 left-2 border-b border-l","bottom-2 right-2 border-b border-r"][i]}`} />
              ))}
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.55rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.08)" }}>
                screenshot
              </p>
            </div>
            <div style={{ padding: "0.875rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.5rem" }}>
                {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
              <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "rgba(255,255,255,0.7)" }}>{p.title}</p>
              <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.35)", marginTop: "0.35rem", lineHeight: 1.5 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: "1rem", marginTop: "0.75rem" }}>
                <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.65rem", fontFamily: "var(--font-mono)", letterSpacing: "0.1em", color: "rgba(255,255,255,0.3)", textDecoration: "none" }}>
                  <GitHubIcon size={10} /> Source
                </a>
                <a href="#" style={{ display: "flex", alignItems: "center", gap: "0.35rem", fontSize: "0.65rem", fontFamily: "var(--font-mono)", letterSpacing: "0.1em", color: "rgba(129,140,248,0.5)", textDecoration: "none" }}>
                  <ExternalLink size={9} /> Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Checkpoint 3: Experience ── */
const EXPERIENCE = [
  {
    id: 1, type: "Internship", role: "Role / Position Title", company: "Company Name",
    period: "Month Year — Month Year",
    points: ["Brief description of key contributions and responsibilities.", "Impact metric or technical achievement."],
    tags: ["Python", "SQL", "React"],
  },
  {
    id: 2, type: "Research", role: "Role / Position Title", company: "Research Lab / Organization",
    period: "Month Year — Month Year",
    points: ["Brief description of research contributions.", "Key finding or technical achievement."],
    tags: ["Machine Learning", "PyTorch"],
  },
  {
    id: 3, type: "Part-time", role: "Role / Position Title", company: "Organization Name",
    period: "Month Year — Present",
    points: ["Brief description of key contributions."],
    tags: ["Web Development", "TypeScript"],
  },
];

function ExperienceContent() {
  return (
    <>
      <PanelLabel>Checkpoint 04</PanelLabel>
      <PanelTitle>Experience</PanelTitle>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", position: "relative", paddingLeft: "1.25rem" }}>
        <div style={{ position: "absolute", left: "0.3rem", top: 4, bottom: 4, width: 1, background: "rgba(255,255,255,0.07)" }} />
        {EXPERIENCE.map((e) => (
          <div key={e.id} style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: "-1.25rem", top: "0.4rem",
              width: 7, height: 7, borderRadius: "50%",
              background: "rgba(129,140,248,0.4)", border: "1px solid rgba(129,140,248,0.2)",
              boxShadow: "0 0 6px 2px rgba(129,140,248,0.1)",
            }} />
            <div style={{ background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.06)", padding: "0.875rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.6rem" }}>
                <div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(129,140,248,0.5)", border: "1px solid rgba(129,140,248,0.15)", padding: "0.1rem 0.4rem" }}>{e.type}</span>
                  <p style={{ fontSize: "0.82rem", fontWeight: 600, color: "rgba(255,255,255,0.75)", marginTop: "0.4rem" }}>{e.role}</p>
                  <p style={{ fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginTop: "0.15rem" }}>{e.company}</p>
                </div>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "rgba(255,255,255,0.25)" }}>{e.period}</p>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 0.6rem" }}>
                {e.points.map((pt, i) => (
                  <li key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem", color: "rgba(255,255,255,0.4)", marginBottom: "0.25rem" }}>
                    <span style={{ color: "rgba(129,140,248,0.4)", flexShrink: 0 }}>—</span> {pt}
                  </li>
                ))}
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                {e.tags.map((t) => <Tag key={t}>{t}</Tag>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Checkpoint 4: Achievements ── */
function AchievementsContent() {
  const categories = [
    { label: "Competitive Programming", items: ["Platform rating / rank — Platform Name", "Competition placement or rank", "Achievement or milestone"] },
    { label: "Certifications", items: ["Certificate Name — Issuer", "Certificate Name — Issuer"] },
    { label: "Academic", items: ["Academic distinction or award", "GPA or academic standing", "Merit scholarship or recognition"] },
    { label: "Technical Milestones", items: ["Open source contribution", "Technical project milestone", "Hackathon placement"] },
  ];

  return (
    <>
      <PanelLabel>Checkpoint 05</PanelLabel>
      <PanelTitle>Achievements</PanelTitle>
      <div style={{ display: "grid", gap: "1.25rem", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {categories.map((cat) => (
          <div key={cat.label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", padding: "1rem" }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(129,140,248,0.45)", marginBottom: "0.75rem" }}>
              {cat.label}
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              {cat.items.map((item, i) => (
                <li key={i} style={{ display: "flex", gap: "0.5rem", fontSize: "0.775rem", color: "rgba(255,255,255,0.45)" }}>
                  <span style={{ color: "rgba(129,140,248,0.3)", flexShrink: 0, marginTop: 1 }}>·</span> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

/* ── Checkpoint 5: Contact ── */
function ContactContent() {
  return (
    <>
      <PanelLabel>Checkpoint 06 — Final</PanelLabel>
      <PanelTitle>The Next Chapter<br />Starts Here.</PanelTitle>
      <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.4)", lineHeight: 1.7, marginBottom: "2rem", maxWidth: 480 }}>
        Every line of code, every solved problem is another step forward.
        The story continues — let's write the next chapter together.
      </p>
      <div style={{ display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
        <ContactCard
          icon={<Mail size={15} />}
          label="Email"
          value="your@email.com"
          href="mailto:your@email.com"
        />
        <ContactCard
          icon={<FileText size={15} />}
          label="Resume"
          value="View / Download"
          href="#"
        />
        <ContactCard
          icon={<GitHubIcon size={15} />}
          label="GitHub"
          value="github.com/username"
          href="#"
        />
        <ContactCard
          icon={<LinkedInIcon size={15} />}
          label="LinkedIn"
          value="linkedin.com/in/username"
          href="#"
        />
      </div>
    </>
  );
}

function ContactCard({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) {
  return (
    <a
      href={href}
      style={{
        display: "flex", alignItems: "center", gap: "0.75rem",
        background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)",
        padding: "0.875rem", textDecoration: "none",
        transition: "border-color 0.2s, background 0.2s",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "rgba(129,140,248,0.2)";
        el.style.background = "rgba(129,140,248,0.04)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.background = "rgba(255,255,255,0.025)";
      }}
    >
      <div style={{ color: "rgba(129,140,248,0.5)", flexShrink: 0 }}>{icon}</div>
      <div>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>{label}</p>
        <p style={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.6)", marginTop: "0.15rem" }}>{value}</p>
      </div>
    </a>
  );
}
