"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MONO = `var(--font-mono-var, 'Courier New', monospace)`;

interface Section {
  id: string;
  label: string;
  num: string;
}

export function LivingTimeline({
  sections,
  activeSection,
}: {
  sections: Section[];
  activeSection: string;
}) {
  const lineRef  = useRef<HTMLDivElement>(null);
  const [nodeActive, setNodeActive] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Draw the timeline line on scroll
    if (!lineRef.current) return;

    gsap.set(lineRef.current, { scaleY: 0, transformOrigin: "top center" });
    gsap.to(lineRef.current, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
      },
    });

    // Activate nodes on section entry
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 45%",
        onEnter: ()  => setNodeActive(p => ({ ...p, [id]: true })),
        onLeave: ()  => setNodeActive(p => ({ ...p, [id]: false })),
        onEnterBack: () => setNodeActive(p => ({ ...p, [id]: true })),
        onLeaveBack: () => setNodeActive(p => ({ ...p, [id]: false })),
      });
    });

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, [sections]);

  return (
    <>
      {/* Desktop-only timeline */}
      <style>{`
        .living-tl { display: flex; }
        @media (max-width: 767px) { .living-tl { display: none; } }
      `}</style>
      <div className="living-tl" style={{
        position: "fixed",
        left: 0, top: 0, bottom: 0,
        width: 64,
        zIndex: 50,
        flexDirection: "column",
        alignItems: "center",
        paddingTop: 72,
        paddingBottom: 72,
        pointerEvents: "none",
      }}>
        {/* Background strip */}
        <div style={{
          position: "absolute",
          inset: 0,
          borderRight: "1px solid rgba(200,16,46,0.08)",
        }} />

        {/* SB monogram at top */}
        <div style={{
          position: "absolute",
          top: 20,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: MONO,
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "rgba(200,16,46,0.5)",
          pointerEvents: "none",
        }}>
          SB
        </div>

        {/* Line spine */}
        <div style={{
          position: "absolute",
          left: "50%",
          top: "12%",
          bottom: "12%",
          width: 1,
          background: "rgba(200,16,46,0.12)",
          transform: "translateX(-50%)",
        }}>
          {/* Drawing line overlay */}
          <div
            ref={lineRef}
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, rgba(200,16,46,0.6) 0%, rgba(200,16,46,0.9) 50%, rgba(200,16,46,0.5) 100%)",
              transformOrigin: "top center",
            }}
          />
        </div>

        {/* Nodes */}
        {sections.map((section, i) => {
          const topPct = 14 + (i * 72) / (sections.length - 1);
          const active = nodeActive[section.id] ?? (section.id === activeSection);
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              title={section.label}
              style={{
                position: "absolute",
                top: `${topPct}%`,
                left: "50%",
                transform: "translate(-50%, -50%)",
                display: "flex",
                alignItems: "center",
                gap: 0,
                pointerEvents: "auto",
                textDecoration: "none",
              }}
            >
              {/* Node ring */}
              <div style={{
                width: active ? 10 : 7,
                height: active ? 10 : 7,
                borderRadius: "50%",
                background: active ? "#C8102E" : "transparent",
                border: `1px solid ${active ? "#C8102E" : "rgba(200,16,46,0.4)"}`,
                boxShadow: active ? "0 0 10px rgba(200,16,46,0.5)" : "none",
                transition: "all 0.3s ease",
                flexShrink: 0,
              }} />
            </a>
          );
        })}

        {/* Section labels — appear on hover-ish via CSS */}
        {sections.map((section, i) => {
          const topPct = 14 + (i * 72) / (sections.length - 1);
          const active = nodeActive[section.id] ?? (section.id === activeSection);
          return (
            <div
              key={`label-${section.id}`}
              style={{
                position: "absolute",
                top: `${topPct}%`,
                left: "calc(100% + 4px)",
                transform: "translateY(-50%)",
                fontFamily: MONO,
                fontSize: 7,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: active ? "rgba(200,16,46,0.8)" : "rgba(200,16,46,0.3)",
                whiteSpace: "nowrap",
                transition: "color 0.3s",
                pointerEvents: "none",
              }}
            >
              {section.num}
            </div>
          );
        })}
      </div>
    </>
  );
}
