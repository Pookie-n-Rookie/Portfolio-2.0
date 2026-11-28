"use client";

import { useEffect, useState, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon, LeetCodeIcon, InstagramIcon } from "@/components/ui/icons";
import { SOCIAL_LINKS } from "@/lib/config";

const DISPLAY = `'Manrope', var(--font-manrope, sans-serif)`;
const BODY    = `'Space Grotesk', var(--font-space, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

function MatReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <motion.div
        initial={{ y: "105%" }}
        animate={inView ? { y: 0 } : { y: "105%" }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => { setYear(new Date().getFullYear()); }, []);
  return <>{year}</>;
}

const SOCIALS = [
  { href: SOCIAL_LINKS.github,    Icon: GitHubIcon,    label: "GitHub"    },
  { href: SOCIAL_LINKS.linkedin,  Icon: LinkedInIcon,  label: "LinkedIn"  },
  { href: SOCIAL_LINKS.leetcode,  Icon: LeetCodeIcon,  label: "LeetCode"  },
  { href: SOCIAL_LINKS.instagram, Icon: InstagramIcon, label: "Instagram" },
];

export function Connect() {
  return (
    <>
      <section
        id="connect"
        style={{
          background: "#0A0A0A",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,4vw,4rem)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow */}
        <div aria-hidden="true" style={{
          position: "absolute", top: "-10%", left: "50%",
          transform: "translateX(-50%)",
          width: "50vw", height: "50vw", maxWidth: 600, maxHeight: 600,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(200,16,46,0.05) 0%, transparent 65%)",
          pointerEvents: "none",
        }} />

        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative" }}>

          {/* Section label */}
          <FadeUp>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
              <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.28em", color: "rgba(200,16,46,0.6)" }}>03</span>
              <div style={{ height: 1, width: 36, background: "rgba(200,16,46,0.25)" }} />
            </div>
          </FadeUp>

          {/* Heading */}
          <div style={{ marginBottom: "clamp(2.5rem,5vw,4rem)" }}>
            <MatReveal>
              <h2 style={{
                fontFamily: DISPLAY, fontWeight: 900,
                fontSize: "clamp(2.8rem,8vw,8rem)",
                lineHeight: 0.92, letterSpacing: "-0.03em",
                color: "#EDEDED", margin: 0,
              }}>
                LET&apos;S
              </h2>
            </MatReveal>
            <MatReveal delay={0.08}>
              <h2 style={{
                fontFamily: DISPLAY, fontWeight: 900,
                fontSize: "clamp(2.8rem,8vw,8rem)",
                lineHeight: 0.92, letterSpacing: "-0.03em",
                color: "#C8102E", margin: 0,
              }}>
                CONNECT.
              </h2>
            </MatReveal>
          </div>

          <FadeUp delay={0.15}>
            <p style={{
              fontFamily: BODY,
              fontSize: "clamp(0.9rem,1.1vw,1rem)",
              color: "rgba(237,237,237,0.35)", lineHeight: 1.85,
              maxWidth: 460, marginBottom: "clamp(2rem,4vw,3rem)",
            }}>
              Interested in AI-driven systems, software engineering, infrastructure, or a collaboration?
              I&apos;d love to hear from you.
            </p>
          </FadeUp>

          {/* Email CTA */}
          <FadeUp delay={0.2}>
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              style={{
                display: "inline-flex", alignItems: "center", gap: 12,
                padding: "14px 28px",
                border: "1px solid rgba(200,16,46,0.3)",
                color: "#C8102E",
                fontFamily: BODY, fontSize: 14, fontWeight: 500,
                textDecoration: "none",
                marginBottom: "clamp(2rem,4vw,3rem)",
                transition: "background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.background = "rgba(200,16,46,0.07)";
                a.style.borderColor = "#C8102E";
              }}
              onMouseLeave={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.background = "transparent";
                a.style.borderColor = "rgba(200,16,46,0.3)";
              }}
            >
              <Mail size={15} />
              {SOCIAL_LINKS.email}
              <ArrowUpRight size={13} />
            </a>
          </FadeUp>

          {/* Socials */}
          <FadeUp delay={0.25}>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
              {SOCIALS.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex", alignItems: "center", gap: 7,
                    fontFamily: BODY, fontSize: 13,
                    color: "rgba(237,237,237,0.25)",
                    textDecoration: "none", transition: "color 0.2s",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(237,237,237,0.7)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(237,237,237,0.25)"; }}
                >
                  <Icon size={15} />
                  {label}
                </a>
              ))}
            </div>
          </FadeUp>

          {/* SB watermark */}
          <div style={{
            position: "absolute", bottom: 0, right: 0,
            fontFamily: DISPLAY, fontWeight: 900,
            fontSize: "clamp(5rem,12vw,11rem)",
            color: "rgba(237,237,237,0.02)",
            lineHeight: 1, userSelect: "none", pointerEvents: "none",
            letterSpacing: "-0.04em",
          }}>
            SB
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.04)", background: "#0A0A0A" }}>
        <div style={{
          maxWidth: 1100, margin: "0 auto",
          padding: "clamp(16px,2.5vw,28px) clamp(1.5rem,4vw,4rem)",
          display: "flex", flexWrap: "wrap",
          alignItems: "center", justifyContent: "space-between", gap: 12,
        }}>
          <p style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em", color: "rgba(237,237,237,0.15)", margin: 0 }}>
            © <CurrentYear /> Swarnendu Banerjee
          </p>
          <p style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em", color: "rgba(237,237,237,0.08)", margin: 0 }}>
            Designed &amp; built with care.
          </p>
        </div>
      </footer>
    </>
  );
}
