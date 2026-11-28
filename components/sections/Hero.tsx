"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { DotGrid } from "@/components/ui/DotGrid";
import { SOCIAL_LINKS } from "@/lib/config";

const EASE = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-mono, monospace)",
          fontSize: 9,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "#C8102E",
          margin: "0 0 3px",
          fontWeight: 600,
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
          fontSize: 11,
          color: "#171717",
          margin: 0,
          fontWeight: 500,
        }}
      >
        {value}
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100svh",
        background: "#F0EEE6",
        position: "relative",
        overflowX: "hidden",
        overflowY: "visible",
        display: "flex",
        flexDirection: "column",
        paddingTop: 68,
      }}
    >
      {/* ── Dot grids ── */}
      <div style={{ position: "absolute", top: 80, right: 24, zIndex: 3 }}>
        <DotGrid rows={6} cols={10} opacity={0.45} />
      </div>
      <div style={{ position: "absolute", bottom: 160, left: 24, zIndex: 3 }}>
        <DotGrid rows={4} cols={6} opacity={0.25} />
      </div>

      {/* ── Metadata bar ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        style={{
          padding: "clamp(16px, 2.5vw, 32px) clamp(20px, 3vw, 48px)",
          display: "flex",
          gap: "clamp(20px, 4vw, 56px)",
          position: "relative",
          zIndex: 4,
        }}
      >
        <Meta label="Status"  value="Open to Opportunities" />
        <Meta label="Degree"  value="B.E. Information Technology" />
        <Meta label="Year"    value="2027" />
      </motion.div>

      {/* ── Name block + photo ── */}
      <div
        style={{
          position: "relative",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: "clamp(260px, 42vw, 600px)",
        }}
      >
        {/* SWARNENDU */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
          style={{ lineHeight: 1, zIndex: 1, position: "relative" }}
        >
          <h1
            style={{
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 900,
              fontSize: "clamp(2.8rem, 13vw, 17rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              color: "#C8102E",
              margin: 0,
              paddingLeft: "clamp(16px, 2.5vw, 40px)",
              whiteSpace: "nowrap",
            }}
          >
            SWARNENDU
          </h1>
        </motion.div>

        {/* BANERJEE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: EASE, delay: 0.18 }}
          style={{ lineHeight: 1, zIndex: 1, position: "relative" }}
        >
          <h1
            style={{
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 900,
              fontSize: "clamp(2.8rem, 13vw, 17rem)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
              color: "#C8102E",
              margin: 0,
              paddingLeft: "clamp(16px, 2.5vw, 40px)",
              whiteSpace: "nowrap",
            }}
          >
            BANERJEE
          </h1>
        </motion.div>

        {/* ── Photo — centered, full height of name block ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.5 }}
          className="hero-photo"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            top: 0,
            bottom: 0,
            width: "clamp(280px, 36vw, 560px)",
            zIndex: 5,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt="Swarnendu Banerjee"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "bottom center",
              display: "block",
              filter: "drop-shadow(0 24px 48px rgba(23,23,23,0.18)) drop-shadow(0 8px 16px rgba(23,23,23,0.08))",
            }}
          />
        </motion.div>
      </div>

      {/* ── Bottom content ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE, delay: 0.75 }}
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(12px, 2vw, 24px)",
          padding: "clamp(16px, 2.5vw, 28px) clamp(20px, 3vw, 48px) clamp(20px, 3vw, 36px)",
          position: "relative",
          zIndex: 4,
        }}
        className="hero-bottom"
      >
        {/* Left — bordered callout */}
        <div
          style={{
            border: "1px solid rgba(200,16,46,0.35)",
            padding: "clamp(14px, 1.8vw, 22px)",
            borderRadius: 2,
          }}
        >
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: "clamp(11px, 1.1vw, 14px)",
              color: "#171717",
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            Information Technology undergraduate at Jadavpur University, passionate about software engineering,
            artificial intelligence and systems design. I build intelligent systems that solve real problems.
          </p>
        </div>

        {/* Right — bio + links */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <p
            style={{
              fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
              fontSize: "clamp(11px, 1.1vw, 14px)",
              color: "#77736D",
              lineHeight: 1.8,
              margin: "0 0 16px",
            }}
          >
            Currently seeking internship opportunities in Software Engineering and AI/ML.
            Open to challenging problems, collaborative teams and meaningful work.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <a
              href="#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                fontSize: 12,
                fontWeight: 600,
                color: "#171717",
                textDecoration: "none",
                borderBottom: "1.5px solid #171717",
                paddingBottom: 2,
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.color = "#C8102E";
                a.style.borderColor = "#C8102E";
              }}
              onMouseLeave={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.color = "#171717";
                a.style.borderColor = "#171717";
              }}
            >
              View Projects
              <ArrowRight size={12} />
            </a>

            {[
              { href: SOCIAL_LINKS.github,   Icon: GitHubIcon,   label: "GitHub" },
              { href: SOCIAL_LINKS.linkedin, Icon: LinkedInIcon, label: "LinkedIn" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{ color: "#77736D", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#C8102E"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#77736D"; }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 639px) {
          .hero-bottom { grid-template-columns: 1fr !important; }
          .hero-photo { width: clamp(180px, 60vw, 280px) !important; left: 50% !important; }
        }
        @media (max-width: 1023px) {
          .hero-photo { width: clamp(220px, 44vw, 440px) !important; }
        }
      `}</style>
    </section>
  );
}
