"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { DESKTOP_ICONS, type SectionId } from "@/data/portfolioData";
import { DossierBook } from "./DossierBook";
import { UVOverlay } from "./UVOverlay";

const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const DISPLAY = `var(--font-syne, sans-serif)`;
const BODY    = `var(--font-inter, sans-serif)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = () => new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false, timeZone: "Asia/Kolkata",
    });
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 1000);
    return () => clearInterval(id);
  }, []);
  return <>{t} IST</>;
}

/* Magnetic icon tile with spring hover effect */
function IconTile({
  icon, index, onClick, active,
}: {
  icon: typeof DESKTOP_ICONS[0];
  index: number;
  onClick: () => void;
  active: boolean;
}) {
  const tileRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 260, damping: 24 });
  const sy = useSpring(my, { stiffness: 260, damping: 24 });

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = tileRef.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    mx.set(dx * 0.14);
    my.set(dy * 0.14);
  }, [mx, my]);

  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return (
    <motion.div
      ref={tileRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15 + index * 0.08, ease: EASE }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      style={{ x: sx, y: sy }}
    >
      <div
        style={{
          border: `1px solid ${active ? "rgba(255,42,84,0.5)" : "rgba(255,255,255,0.08)"}`,
          background: active ? "rgba(255,42,84,0.06)" : "rgba(14,14,17,0.9)",
          backdropFilter: "blur(16px)",
          padding: "clamp(16px,2vw,24px)",
          width: "clamp(130px,14vw,180px)",
          aspectRatio: "1 / 1.1",
          display: "flex", flexDirection: "column",
          justifyContent: "space-between",
          transition: "border-color 0.25s, background 0.25s, box-shadow 0.25s",
          cursor: "none",
          boxShadow: active ? "0 0 32px rgba(255,42,84,0.08)" : "none",
        }}
        onMouseEnter={e => {
          if (!active) {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.16)";
            (e.currentTarget as HTMLElement).style.background   = "rgba(20,20,24,0.95)";
            (e.currentTarget as HTMLElement).style.boxShadow    = "0 16px 48px rgba(0,0,0,0.5)";
          }
        }}
        onMouseLeave={e => {
          if (!active) {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
            (e.currentTarget as HTMLElement).style.background   = "rgba(14,14,17,0.9)";
            (e.currentTarget as HTMLElement).style.boxShadow    = "none";
          }
        }}
      >
        {/* Top row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <span style={{
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.2em",
            color: "rgba(255,42,84,0.6)",
          }}>
            {icon.index}
          </span>
          <div style={{
            width: 5, height: 5, borderRadius: "50%",
            background: active ? "#FF2A54" : "rgba(255,255,255,0.1)",
            transition: "background 0.2s",
          }} />
        </div>

        {/* Center — anodized grid decoration */}
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 3,
          opacity: 0.12,
        }}>
          {Array.from({ length: 9 }).map((_, k) => (
            <div key={k} style={{
              height: 3,
              background: "rgba(255,255,255,1)",
            }} />
          ))}
        </div>

        {/* Bottom */}
        <div>
          <div style={{
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
            textTransform: "uppercase", color: "rgba(244,244,240,0.75)",
            marginBottom: 4,
          }}>
            {icon.fileId}
          </div>
          <div style={{
            fontFamily: MONO, fontSize: 7, letterSpacing: "0.1em",
            color: "rgba(138,138,147,0.6)",
          }}>
            {icon.meta}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Workstation({ onReplayIntro }: { onReplayIntro: () => void }) {
  const [activeDossier, setActiveDossier] = useState<SectionId | null>(null);
  const [uvMode, setUvMode] = useState(false);
  const desktopRef = useRef<HTMLDivElement>(null);

  /* Subtle 3D mouse parallax on icon grid */
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 80, damping: 25 });
  const sRotY = useSpring(rotY, { stiffness: 80, damping: 25 });

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height, left, top } = currentTarget.getBoundingClientRect();
    const nx = (clientX - left) / width  - 0.5;
    const ny = (clientY - top)  / height - 0.5;
    rotX.set(ny * -1.5);
    rotY.set(nx * 1.5);
  }, [rotX, rotY]);

  const onMouseLeave = useCallback(() => {
    rotX.set(0);
    rotY.set(0);
  }, [rotX, rotY]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "x") setUvMode(v => !v);
      if (e.key === "Escape") setActiveDossier(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      ref={desktopRef}
      style={{
        position: "fixed", inset: 0,
        background: "#070708",
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural grid lines */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.016) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.016) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }} />

      {/* Holographic SB watermark */}
      <div aria-hidden="true" style={{
        position: "absolute", right: "-4vw", bottom: "-4vw",
        fontFamily: DISPLAY, fontWeight: 800,
        fontSize: "clamp(14rem, 28vw, 36rem)",
        color: "rgba(255,42,84,0.025)",
        lineHeight: 1, letterSpacing: "-0.04em",
        userSelect: "none", pointerEvents: "none",
      }}>
        SB
      </div>

      {/* ── TOP TELEMETRY BAR ── */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 36, zIndex: 50,
          background: "rgba(7,7,8,0.92)", backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "flex", alignItems: "center",
          padding: "0 clamp(1rem,2.5vw,2rem)",
          gap: 20,
        }}
      >
        {/* Left */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%", background: "#10B981",
            boxShadow: "0 0 8px rgba(16,185,129,0.6)",
          }} className="pulse" />
          <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.3em", color: "rgba(255,255,255,0.3)" }}>
            OS // SB-378
          </span>
          <span style={{ fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em", color: "rgba(16,185,129,0.4)" }}>
            ONLINE // SECURE
          </span>
          {activeDossier && (
            <span style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
              color: "rgba(255,42,84,0.5)",
              borderLeft: "1px solid rgba(255,255,255,0.08)",
              paddingLeft: 10, marginLeft: 4,
            }}>
              {DESKTOP_ICONS.find(i => i.id === activeDossier)?.fileId}
            </span>
          )}
        </div>

        {/* Center — clock */}
        <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.14em", color: "rgba(255,255,255,0.2)" }}>
          <Clock />
        </span>

        {/* Right — controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, justifyContent: "flex-end" }}>
          <button
            onClick={() => setUvMode(v => !v)}
            style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: uvMode ? "#10B981" : "rgba(255,255,255,0.2)",
              background: uvMode ? "rgba(16,185,129,0.08)" : "transparent",
              border: `1px solid ${uvMode ? "rgba(16,185,129,0.4)" : "rgba(255,255,255,0.08)"}`,
              padding: "3px 10px", cursor: "none",
              transition: "all 0.2s",
            }}
          >
            [X] UV MODE
          </button>
          <button
            onClick={onReplayIntro}
            style={{
              fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.18)",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.06)",
              padding: "3px 10px", cursor: "none",
              transition: "border-color 0.2s, color 0.2s",
            }}
            onMouseEnter={e => { e.currentTarget.style.color = "rgba(255,42,84,0.6)"; e.currentTarget.style.borderColor = "rgba(255,42,84,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.18)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
          >
            Replay Intro
          </button>
        </div>
      </motion.header>

      {/* ── DESKTOP ICON GRID ── */}
      <motion.div
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={{
          position: "absolute", inset: 0, top: 36,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          perspective: "800px",
          rotateX: sRotX, rotateY: sRotY,
        }}
      >
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
          style={{ marginBottom: "clamp(2rem,5vh,4rem)", textAlign: "center" }}
        >
          <div style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.3em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.15)",
            marginBottom: 8,
          }}>
            Workstation Active · SB-378 · Jadavpur University
          </div>
          <div style={{
            fontFamily: DISPLAY, fontWeight: 700,
            fontSize: "clamp(1.1rem,2vw,1.6rem)",
            letterSpacing: "-0.02em",
            color: "rgba(244,244,240,0.6)",
          }}>
            Select a dossier to begin.
          </div>
        </motion.div>

        {/* Icons — 3+2 responsive grid */}
        <div style={{
          display: "flex", flexWrap: "wrap",
          gap: "clamp(10px,1.5vw,16px)",
          justifyContent: "center",
          maxWidth: "clamp(500px,80vw,1000px)",
        }}>
          {DESKTOP_ICONS.map((icon, i) => (
            <IconTile
              key={icon.id}
              icon={icon}
              index={i}
              active={activeDossier === icon.id}
              onClick={() => setActiveDossier(prev => prev === icon.id ? null : icon.id)}
            />
          ))}
        </div>

        {/* Bottom hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0, ease: "easeIn" }}
          style={{
            marginTop: "clamp(2.5rem,5vh,4rem)",
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.22em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.1)",
            textAlign: "center",
          }}
        >
          Press [X] to toggle Forensic UV Mode &nbsp;·&nbsp; Press [ESC] to close dossier
        </motion.div>
      </motion.div>

      {/* ── DOSSIER OVERLAY ── */}
      {activeDossier && (
        <DossierBook
          sectionId={activeDossier}
          onClose={() => setActiveDossier(null)}
          onSectionChange={setActiveDossier}
          uvMode={uvMode}
        />
      )}

      {/* ── UV OVERLAY ── */}
      <UVOverlay active={uvMode} />
    </div>
  );
}
