"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";

interface Props { onComplete: () => void; }

const MONO = `var(--font-mono, 'Courier New', monospace)`;

const MESSAGES = [
  "Initializing system...",
  "Loading portfolio...",
  "Mounting assets...",
  "Starting interface...",
  "Ready.",
];

export function BootScreen({ onComplete }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef  = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [msgs, setMsgs]         = useState<string[]>([]);

  const addMsg = useCallback((msg: string) => {
    setMsgs(m => [...m, msg]);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(wrapRef.current, {
            opacity: 0, duration: 0.6, ease: "power2.inOut", delay: 0.3,
            onComplete,
          });
        },
      });

      tl.to(counter, {
        val: 100,
        duration: 2.8,
        ease: "power1.inOut",
        onUpdate() {
          const v = Math.round(counter.val);
          setProgress(v);
          if (barRef.current) barRef.current.style.width = `${counter.val}%`;
        },
      });

      tl.call(() => addMsg(MESSAGES[0]), [], 0.25);
      tl.call(() => addMsg(MESSAGES[1]), [], 0.75);
      tl.call(() => addMsg(MESSAGES[2]), [], 1.3);
      tl.call(() => addMsg(MESSAGES[3]), [], 1.9);
      tl.call(() => addMsg(MESSAGES[4]), [], 2.65);
      tl.to({}, { duration: 0.5 });
    }, wrapRef);

    return () => ctx.revert();
  }, [addMsg, onComplete]);

  return (
    <div
      ref={wrapRef}
      style={{
        position: "fixed", inset: 0,
        background: "#000",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Top-left label */}
      <div style={{
        position: "absolute", top: 20, left: 28,
        fontFamily: MONO, fontSize: 9,
        letterSpacing: "0.3em", textTransform: "uppercase",
        color: "rgba(255,255,255,0.15)",
      }}>
        SB_OS &nbsp;·&nbsp; v1.0.0
      </div>

      {/* Center content */}
      <div style={{ width: "clamp(220px, 28vw, 340px)" }}>
        {/* Logo mark */}
        <div style={{ marginBottom: 40, display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 8, height: 8, borderRadius: "50%",
            background: "#C8102E", flexShrink: 0,
          }} />
          <span style={{
            fontFamily: MONO, fontSize: 10,
            letterSpacing: "0.35em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.35)",
          }}>
            SB_OS
          </span>
        </div>

        {/* Progress track */}
        <div style={{
          width: "100%", height: 1,
          background: "rgba(255,255,255,0.08)",
          position: "relative", marginBottom: 10,
        }}>
          <div
            ref={barRef}
            style={{
              position: "absolute", left: 0, top: 0,
              height: "100%", width: "0%",
              background: "#C8102E",
            }}
          />
        </div>

        {/* Loading / percent row */}
        <div style={{
          display: "flex", justifyContent: "space-between",
          marginBottom: 28,
        }}>
          <span style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
            textTransform: "uppercase", color: "rgba(255,255,255,0.18)",
          }}>
            Loading
          </span>
          <span style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em",
            color: "rgba(200,16,46,0.75)",
          }}>
            {progress}%
          </span>
        </div>

        {/* Boot messages */}
        <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
          {msgs.map((msg, i) => (
            <div
              key={i}
              style={{
                fontFamily: MONO, fontSize: 9, letterSpacing: "0.08em",
                color: msg === "Ready." ? "rgba(200,16,46,0.9)" : "rgba(255,255,255,0.18)",
                transition: "color 0.3s",
              }}
            >
              &gt;&nbsp;{msg}
            </div>
          ))}
        </div>
      </div>

      {/* Skip */}
      <button
        onClick={() => gsap.to(wrapRef.current, { opacity: 0, duration: 0.3, onComplete })}
        style={{
          position: "absolute", top: 20, right: 28,
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.18)",
          fontFamily: MONO, fontSize: 9,
          letterSpacing: "0.2em", textTransform: "uppercase",
          padding: "6px 14px", cursor: "pointer",
          transition: "border-color 0.2s, color 0.2s",
        }}
        onMouseEnter={e => {
          const b = e.currentTarget;
          b.style.borderColor = "rgba(200,16,46,0.4)";
          b.style.color = "rgba(200,16,46,0.7)";
        }}
        onMouseLeave={e => {
          const b = e.currentTarget;
          b.style.borderColor = "rgba(255,255,255,0.08)";
          b.style.color = "rgba(255,255,255,0.18)";
        }}
      >
        Skip
      </button>
    </div>
  );
}
