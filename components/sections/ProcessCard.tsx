"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const ANTON   = "var(--font-anton, 'Anton', sans-serif)";
const JAKARTA = "var(--font-jakarta, 'Plus Jakarta Sans', sans-serif)";
const MONO    = "var(--font-mono, 'JetBrains Mono', monospace)";

const WORDS = [
  {
    word: "ARCHITECT",
    caption: "Design systems from first principles.\nEvery constraint is a creative opportunity.",
  },
  {
    word: "ENGINEER",
    caption: "Turn architecture into production reality.\nMeasured, iterated, shipped.",
  },
  {
    word: "DELIVER",
    caption: "Outcomes over artifacts.\nMTTR down. Reliability up.",
  },
];

export function ProcessCard() {
  const [activeIdx, setActiveIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-100px" });
  const [imgError, setImgError] = useState(false);

  return (
    <section
      style={{
        background: "#FFFFFF",
        padding: "0 clamp(20px, 6vw, 80px) clamp(72px, 10vh, 120px)",
      }}
    >
      <div
        ref={ref}
        style={{
          background: "#050505",
          borderRadius: 20,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "clamp(400px, 55vh, 700px)",
        }}
      >
        {/* Left: words */}
        <div style={{
          padding: "clamp(40px, 6vw, 80px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "clamp(8px, 1.5vh, 16px)",
        }}>
          {WORDS.map((item, i) => (
            <div
              key={item.word}
              onMouseEnter={() => setActiveIdx(i)}
              style={{ cursor: "default" }}
            >
              <motion.div
                animate={{ color: i === activeIdx ? "#FFFFFF" : "#262626" }}
                transition={{ duration: 0.25 }}
                style={{
                  fontFamily: ANTON,
                  fontSize: "clamp(48px, 7vw, 110px)",
                  lineHeight: 0.9,
                  letterSpacing: "-0.02em",
                  userSelect: "none",
                }}
              >
                {item.word}
              </motion.div>
            </div>
          ))}

          {/* Caption */}
          <div style={{ marginTop: "clamp(20px, 3vh, 36px)" }}>
            <motion.p
              key={activeIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: JAKARTA,
                fontSize: "clamp(0.82rem, 1vw, 0.95rem)",
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.7,
                whiteSpace: "pre-line",
                maxWidth: "32ch",
              }}
            >
              {WORDS[activeIdx].caption}
            </motion.p>
          </div>
        </div>

        {/* Right: photo */}
        <div style={{ position: "relative", minHeight: 320 }}>
          {!imgError ? (
            <Image
              src="/images/pic2.jpg"
              alt=""
              fill
              style={{ objectFit: "cover", objectPosition: "center top" }}
              onError={() => setImgError(true)}
            />
          ) : (
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{
                fontFamily: ANTON, fontSize: "clamp(60px, 10vw, 140px)",
                color: "#262626", letterSpacing: "-0.02em",
              }}>SB</span>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
