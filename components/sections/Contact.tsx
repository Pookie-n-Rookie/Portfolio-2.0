"use client";

import { useState, useEffect } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Mail, ArrowUpRight, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, InstagramIcon } from "@/components/ui/icons";
import { SOCIAL_LINKS } from "@/lib/config";

function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return <>{year}</>;
}

export function Contact() {
  return (
    <>
      <section
        id="contact"
        style={{
          padding: "clamp(5rem, 10vw, 9rem) 0 clamp(4rem, 8vw, 7rem)",
          borderTop: "1px solid rgba(23,23,23,0.08)",
          background: "#171717",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Accent glow */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "-20%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "60vw",
            height: "60vw",
            maxWidth: 800,
            maxHeight: 800,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,16,46,0.08) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", position: "relative" }}>

          {/* Section number */}
          <ScrollReveal>
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
              <span
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 10,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(200,16,46,0.6)",
                }}
              >
                08
              </span>
              <div style={{ height: 1, width: 48, background: "rgba(200,16,46,0.3)" }} />
            </div>
          </ScrollReveal>

          {/* Main headline */}
          <ScrollReveal>
            <h2
              style={{
                fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
                fontWeight: 900,
                fontSize: "clamp(2.8rem, 8vw, 8rem)",
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: "#F0EEE6",
                margin: "0 0 24px",
              }}
            >
              LET&apos;S
              <br />
              BUILD
              <br />
              SOMETHING
              <br />
              <span style={{ color: "#C8102E" }}>MEANINGFUL.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p
              style={{
                fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                fontSize: "clamp(1rem, 1.3vw, 1.1rem)",
                lineHeight: 1.85,
                color: "rgba(240,238,230,0.5)",
                maxWidth: 500,
                marginBottom: 48,
              }}
            >
              Interested in AI-driven systems, software engineering, infrastructure or an interesting
              collaboration? I&apos;d love to connect and exchange ideas.
            </p>
          </ScrollReveal>

          {/* Email CTA */}
          <ScrollReveal delay={0.15}>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                padding: "16px 32px",
                border: "1px solid rgba(200,16,46,0.4)",
                color: "#C8102E",
                fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                fontSize: 14,
                fontWeight: 500,
                textDecoration: "none",
                marginBottom: 16,
                marginRight: 16,
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.background = "rgba(200,16,46,0.08)";
                a.style.borderColor = "#C8102E";
              }}
              onMouseLeave={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.background = "transparent";
                a.style.borderColor = "rgba(200,16,46,0.4)";
              }}
            >
              <Mail size={16} />
              {SOCIAL_LINKS.email}
              <ArrowUpRight size={14} />
            </a>
          </ScrollReveal>

          {/* Phone */}
          <ScrollReveal delay={0.18}>
            <a
              href={`tel:${SOCIAL_LINKS.phone}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "'Space Grotesk', var(--font-space, sans-serif)",
                fontSize: 13,
                color: "rgba(240,238,230,0.3)",
                textDecoration: "none",
                marginBottom: 48,
                transition: "color 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,238,230,0.6)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,238,230,0.3)"; }}
            >
              <Phone size={14} />
              {SOCIAL_LINKS.phone}
            </a>
          </ScrollReveal>

          {/* Social links */}
          <ScrollReveal delay={0.2}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 9,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "rgba(240,238,230,0.2)",
                }}
              >
                Also on
              </span>
              <div style={{ width: 24, height: 1, background: "rgba(240,238,230,0.08)", margin: "0 4px" }} />
              <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
                {[
                  { href: SOCIAL_LINKS.github,    Icon: GitHubIcon,    label: "GitHub" },
                  { href: SOCIAL_LINKS.linkedin,  Icon: LinkedInIcon,  label: "LinkedIn" },
                  { href: SOCIAL_LINKS.leetcode,  Icon: LeetCodeIcon,  label: "LeetCode" },
                  { href: SOCIAL_LINKS.instagram, Icon: InstagramIcon, label: "Instagram" },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 13,
                      color: "rgba(240,238,230,0.4)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#F0EEE6"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,238,230,0.4)"; }}
                  >
                    <Icon size={15} />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* SB signature */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              right: 32,
              fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
              fontWeight: 900,
              fontSize: "clamp(5rem, 12vw, 12rem)",
              color: "rgba(240,238,230,0.025)",
              lineHeight: 1,
              userSelect: "none",
              pointerEvents: "none",
              letterSpacing: "-0.04em",
            }}
          >
            SB
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(240,238,230,0.06)", background: "#171717" }}>
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "clamp(20px, 3vw, 32px) 32px",
          }}
        >
          {/* Top row — name + tagline */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 20,
              marginBottom: 20,
              paddingBottom: 20,
              borderBottom: "1px solid rgba(240,238,230,0.05)",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'Manrope', var(--font-manrope, sans-serif)",
                  fontWeight: 700,
                  fontSize: 15,
                  color: "rgba(240,238,230,0.7)",
                  margin: "0 0 4px",
                  letterSpacing: "-0.01em",
                }}
              >
                Swarnendu Banerjee
              </p>
              <p
                style={{
                  fontFamily: "var(--font-mono, monospace)",
                  fontSize: 9,
                  letterSpacing: "0.14em",
                  color: "rgba(240,238,230,0.25)",
                  margin: 0,
                }}
              >
                Software Engineer &nbsp;·&nbsp; AI/ML &amp; AIOps Enthusiast &nbsp;·&nbsp; Systems Enthusiast &nbsp;·&nbsp; Kolkata, India
              </p>
            </div>

            {/* Footer social icons */}
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {[
                { href: SOCIAL_LINKS.github,    Icon: GitHubIcon,    label: "GitHub" },
                { href: SOCIAL_LINKS.linkedin,  Icon: LinkedInIcon,  label: "LinkedIn" },
                { href: SOCIAL_LINKS.leetcode,  Icon: LeetCodeIcon,  label: "LeetCode" },
                { href: SOCIAL_LINKS.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: `mailto:${SOCIAL_LINKS.email}`, Icon: Mail, label: "Email" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{ color: "rgba(240,238,230,0.2)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,238,230,0.6)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,238,230,0.2)"; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Bottom row */}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 10,
                letterSpacing: "0.14em",
                color: "rgba(240,238,230,0.2)",
                margin: 0,
              }}
            >
              © <CurrentYear /> Swarnendu Banerjee. All rights reserved.
            </p>
            <p
              style={{
                fontFamily: "var(--font-mono, monospace)",
                fontSize: 10,
                letterSpacing: "0.14em",
                color: "rgba(240,238,230,0.12)",
                margin: 0,
              }}
            >
              Designed &amp; built with care.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
