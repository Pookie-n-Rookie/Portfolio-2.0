"use client";

import { useRef, useState } from "react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

export function MagneticButton({ children, href, onClick }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.28, y: y * 0.28 });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
    setHovered(false);
  };

  const MONO = "var(--font-mono, 'JetBrains Mono', monospace)";

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        width: 130, height: 130,
        borderRadius: "50%",
        border: "1px solid #0A0A0A",
        background: hovered ? "#0A0A0A" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
        transition: "background 0.25s, border-color 0.25s",
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transitionProperty: hovered ? "background, border-color, transform" : "background, border-color, transform",
        transitionDuration: hovered ? "0.25s, 0.25s, 0.1s" : "0.25s, 0.25s, 0.4s",
        userSelect: "none",
      }}
    >
      <span style={{
        fontFamily: MONO, fontSize: 10, letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: hovered ? "#F2F2F2" : "#0A0A0A",
        transition: "color 0.25s",
        textAlign: "center",
        lineHeight: 1.4,
      }}>
        {children}
      </span>
    </div>
  );

  if (href) {
    return (
      <a href={href} style={{ textDecoration: "none", display: "inline-block" }}>
        {inner}
      </a>
    );
  }

  return <div onClick={onClick} style={{ display: "inline-block" }}>{inner}</div>;
}
