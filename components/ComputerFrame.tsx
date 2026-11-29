"use client";

import { type ReactNode } from "react";

const MONO = `var(--font-mono, 'Courier New', monospace)`;

interface Props {
  children: ReactNode;
  powerLedOn?: boolean;
}

export function ComputerFrame({ children, powerLedOn = false }: Props) {
  return (
    <>
      <style>{`
        .cf-desktop { display: flex; }
        .cf-mobile  { display: none; }
        @media (max-width: 1023px) {
          .cf-desktop { display: none; }
          .cf-mobile  { display: flex; }
        }
      `}</style>

      {/* ═══ DESKTOP — Apple Studio Display aesthetic ═══ */}
      <div
        className="cf-desktop"
        style={{
          position: "fixed", inset: 0,
          background: "#050507",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        {/* Soft ambient backlight behind screen */}
        <div
          aria-hidden
          style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            background:
              "radial-gradient(ellipse 55% 48% at 50% 42%, rgba(59,130,246,0.045) 0%, transparent 72%)",
          }}
        />

        {/* ── Monitor body ──
            Width formula keeps the monitor inside the viewport on any screen:
              - never wider than viewport − 48 px margin
              - never taller than available height (100dvh − 145 px for stand + padding)
              - hard max 1336 px
        */}
        <div
          style={{
            position: "relative",
            width:
              "min(calc(100vw - 48px), calc((100dvh - 145px) * 1.6 + 36px), 1336px)",
            padding: "18px 18px 0",
            background:
              "linear-gradient(145deg, #2c2c30 0%, #1e1e23 45%, #141418 100%)",
            borderRadius: 14,
            boxShadow: `
              0 0 0 1px rgba(255,255,255,0.07),
              inset 0 0 0 1px rgba(255,255,255,0.025),
              0 70px 180px rgba(0,0,0,0.98),
              0 20px 40px rgba(0,0,0,0.55)
            `,
          }}
        >
          {/* Top bezel hairline accent */}
          <div
            aria-hidden
            style={{
              position: "absolute", top: 10, left: 32, right: 32, height: 1,
              background:
                "linear-gradient(to right, transparent, rgba(255,255,255,0.055), transparent)",
              pointerEvents: "none",
            }}
          />

          {/* ── Screen area ── */}
          <div
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              background: "#050507",
              overflow: "hidden",
              borderRadius: "5px 5px 0 0",
              position: "relative",
            }}
          >
            {/* Glass glare overlay — subtle top-left sheen */}
            <div
              aria-hidden
              style={{
                position: "absolute", inset: 0, zIndex: 100,
                pointerEvents: "none",
                background:
                  "linear-gradient(130deg, rgba(255,255,255,0.025) 0%, transparent 52%)",
              }}
            />
            {/* SVG micro-noise for tactile depth */}
            <div
              aria-hidden
              style={{
                position: "absolute", inset: 0, zIndex: 99,
                pointerEvents: "none",
                opacity: 0.028,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundSize: "120px 120px",
              }}
            />
            {children}
          </div>

          {/* Bottom bezel row — SB brand + power LED */}
          <div
            style={{
              height: 32,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                fontFamily: MONO, fontSize: 7, letterSpacing: "0.32em",
                color: "rgba(255,255,255,0.1)", textTransform: "uppercase",
              }}
            >
              SB
            </span>
            <div
              className={powerLedOn ? "pulse" : ""}
              style={{
                width: 5, height: 5, borderRadius: "50%",
                background: powerLedOn ? "#10B981" : "rgba(255,255,255,0.1)",
                transition: "background 0.6s",
              }}
            />
          </div>

          {/* Metallic edge highlight */}
          <div
            aria-hidden
            style={{
              position: "absolute", inset: 0, borderRadius: 14,
              pointerEvents: "none",
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.032) 0%, transparent 38%)",
            }}
          />
        </div>

        {/* ── Stand — tapered neck ── */}
        <div
          style={{
            width: 72, height: 62,
            background:
              "linear-gradient(to bottom, #252529 0%, #1b1b1f 55%, #161619 100%)",
            clipPath: "polygon(26% 0%, 74% 0%, 100% 100%, 0% 100%)",
          }}
        />

        {/* ── Stand — base oval ── */}
        <div
          style={{
            width: "min(260px, 20vw)", height: 7,
            background:
              "linear-gradient(to right, #161619 0%, #2b2b2f 38%, #252528 62%, #161619 100%)",
            borderRadius: 4,
            boxShadow: "0 6px 28px rgba(0,0,0,0.75)",
          }}
        />
      </div>

      {/* ═══ MOBILE — edge-to-edge OS ═══ */}
      <div
        className="cf-mobile"
        style={{
          position: "fixed", inset: 0,
          background: "#050507",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            position: "absolute", inset: 0,
            overflow: "hidden",
            background: "#050507",
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
}
