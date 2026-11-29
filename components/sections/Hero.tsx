"use client";

import { useState } from "react";
import Image from "next/image";

const ANTON = "var(--font-anton, 'Anton', sans-serif)";
const MONO  = "var(--font-mono, 'JetBrains Mono', monospace)";

const TICKER_UNIT = "AI SYSTEMS ENGINEER · DISTRIBUTED SYSTEMS · AGENTIC AI · PAYPAL ALUMNI · ".repeat(4);

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100dvh",
        background: "#F2F2F2",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        paddingTop: "clamp(52px, 6vh, 68px)",
      }}
    >
      {/* Stacked full name — always fully visible */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 clamp(16px, 4vw, 48px)",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: ANTON,
            fontSize: "clamp(72px, 17.5vw, 256px)",
            color: "#0A0A0A",
            lineHeight: 0.86,
            letterSpacing: "-0.02em",
            userSelect: "none",
          }}
        >
          SWARNENDU
        </div>
        <div
          style={{
            fontFamily: ANTON,
            fontSize: "clamp(72px, 17.5vw, 256px)",
            color: "#0A0A0A",
            lineHeight: 0.86,
            letterSpacing: "-0.02em",
            userSelect: "none",
          }}
        >
          BANERJEE
        </div>
      </div>

      {/* Portrait — bottom center, in front of text */}
      {!imgError && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 3,
            width: "clamp(260px, 38vw, 540px)",
            pointerEvents: "none",
          }}
        >
          <Image
            src="/images/pic1.png"
            alt="Swarnendu Banerjee"
            width={540}
            height={720}
            style={{ width: "100%", height: "auto", objectFit: "contain", objectPosition: "bottom", display: "block" }}
            onError={() => setImgError(true)}
            priority
          />
        </div>
      )}

      {/* Floating metadata — top left */}
      <div
        style={{
          position: "absolute",
          top: "clamp(80px, 12vh, 140px)",
          left: "clamp(20px, 4vw, 56px)",
          zIndex: 4,
        }}
      >
        <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#666666", lineHeight: 1.8 }}>
          <div>AI Systems</div>
          <div>Distributed Engineer</div>
        </div>
      </div>

      {/* Scroll indicator — bottom right, above ticker */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(52px, 7vh, 72px)",
          right: "clamp(20px, 4vw, 56px)",
          zIndex: 5,
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", color: "#666666" }}>
          Scroll down
        </span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            animation: "bob 1.8s ease-in-out infinite",
          }}
        >
          <div style={{ width: 1, height: 20, background: "#666666" }} />
          <span style={{ color: "#666666", fontSize: 12, lineHeight: 1 }}>↓</span>
        </div>
      </div>

      {/* Running role ticker — bottom strip */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 4,
          borderTop: "1px solid rgba(0,0,0,0.08)",
          background: "#F2F2F2",
          padding: "10px 0",
          overflow: "hidden",
        }}
      >
        <div className="marquee-track" style={{ animationDuration: "22s" }}>
          {[0, 1].map(n => (
            <span
              key={n}
              style={{
                fontFamily: MONO,
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#666666",
                whiteSpace: "nowrap",
                flexShrink: 0,
                paddingRight: "3em",
              }}
            >
              {TICKER_UNIT}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(5px); }
        }
      `}</style>
    </section>
  );
}
