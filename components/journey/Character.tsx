"use client";

interface CharacterProps {
  stage: 1 | 2 | 3 | 4;
  walking?: boolean;
  flipped?: boolean;
  height?: number;
}

/* ── Stage 1: Child ─────────────────────────────────────── */
function ChildCharacter() {
  return (
    <svg viewBox="0 0 50 80" width="50" height="80" aria-hidden="true">
      {/* Head — large, round (child proportions) */}
      <circle cx="25" cy="13" r="12" fill="#e8d5be" />
      {/* Hair */}
      <path d="M13 11 Q14 1 25 2 Q36 1 37 11 Q34 5 25 5 Q16 5 13 11Z" fill="#1a0e06" />
      {/* Neck */}
      <rect x="22" y="25" width="6" height="4" fill="#e8d5be" />
      {/* Body - colorful top */}
      <g className="walk-body">
        <rect x="15" y="29" width="20" height="17" rx="3" fill="#c0392b" />
        {/* Left arm */}
        <g className="walk-arm-a">
          <rect x="6" y="29" width="8" height="15" rx="4" fill="#c0392b" />
          <ellipse cx="10" cy="45" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Right arm */}
        <g className="walk-arm-b">
          <rect x="36" y="29" width="8" height="15" rx="4" fill="#c0392b" />
          <ellipse cx="40" cy="45" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Shorts */}
        <rect x="15" y="45" width="20" height="10" rx="2" fill="#2c3e50" />
        {/* Left leg */}
        <g className="walk-leg-a">
          <rect x="15" y="54" width="8" height="16" rx="4" fill="#e8d5be" />
          <ellipse cx="19" cy="71" rx="6" ry="3" fill="#1a1a1a" />
        </g>
        {/* Right leg */}
        <g className="walk-leg-b">
          <rect x="27" y="54" width="8" height="16" rx="4" fill="#e8d5be" />
          <ellipse cx="31" cy="71" rx="6" ry="3" fill="#1a1a1a" />
        </g>
      </g>
    </svg>
  );
}

/* ── Stage 2: Student ───────────────────────────────────── */
function StudentCharacter() {
  return (
    <svg viewBox="0 0 54 94" width="54" height="94" aria-hidden="true">
      {/* Head */}
      <circle cx="27" cy="12" r="10" fill="#e8d5be" />
      {/* Hair */}
      <path d="M17 10 Q18 2 27 2 Q36 2 37 10 Q34 5 27 5 Q20 5 17 10Z" fill="#1a0e06" />
      {/* Neck */}
      <rect x="24" y="22" width="6" height="4" fill="#e8d5be" />
      <g className="walk-body">
        {/* Backpack */}
        <rect x="30" y="26" width="11" height="17" rx="3" fill="#7b6b55" />
        <rect x="32" y="29" width="7" height="4" rx="2" fill="#6a5a46" />
        {/* Body */}
        <rect x="16" y="26" width="17" height="20" rx="3" fill="#2a5080" />
        {/* Left arm */}
        <g className="walk-arm-a">
          <rect x="7" y="26" width="8" height="18" rx="4" fill="#2a5080" />
          <ellipse cx="11" cy="45" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Right arm */}
        <g className="walk-arm-b">
          <rect x="33" y="26" width="8" height="18" rx="4" fill="#2a5080" />
          <ellipse cx="37" cy="45" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Jeans */}
        <rect x="16" y="45" width="17" height="8" rx="2" fill="#1a2a40" />
        {/* Left leg */}
        <g className="walk-leg-a">
          <rect x="16" y="52" width="7" height="22" rx="3.5" fill="#2a3d58" />
          <ellipse cx="19" cy="75" rx="6" ry="3" fill="#0f0f0f" />
        </g>
        {/* Right leg */}
        <g className="walk-leg-b">
          <rect x="27" y="52" width="7" height="22" rx="3.5" fill="#2a3d58" />
          <ellipse cx="30" cy="75" rx="6" ry="3" fill="#0f0f0f" />
        </g>
      </g>
    </svg>
  );
}

/* ── Stage 3: Developer ─────────────────────────────────── */
function DeveloperCharacter() {
  return (
    <svg viewBox="0 0 54 96" width="54" height="96" aria-hidden="true">
      {/* Head */}
      <circle cx="27" cy="11" r="10" fill="#e8d5be" />
      {/* Hair */}
      <path d="M17 9 Q18 1 27 1 Q36 1 37 9 Q34 4 27 4 Q20 4 17 9Z" fill="#1a0e06" />
      {/* Hood */}
      <path d="M15 11 Q16 2 27 2 Q38 2 39 11 Q36 6 27 6 Q18 6 15 11Z" fill="#1e1e2e" opacity="0.6" />
      {/* Neck */}
      <rect x="24" y="21" width="6" height="4" fill="#e8d5be" />
      <g className="walk-body">
        {/* Hoodie body */}
        <path d="M14 25 L16 50 L38 50 L40 25 Q38 23 32 23 L27 25 L22 23 Q16 23 14 25Z" fill="#1e1e2e" />
        {/* Pocket */}
        <rect x="20" y="38" width="14" height="10" rx="2" fill="#181828" />
        {/* Left arm */}
        <g className="walk-arm-a">
          <rect x="6" y="25" width="9" height="20" rx="4" fill="#1e1e2e" />
          <ellipse cx="10" cy="46" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Right arm */}
        <g className="walk-arm-b">
          <rect x="39" y="25" width="9" height="20" rx="4" fill="#1e1e2e" />
          <ellipse cx="43" cy="46" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Dark jeans */}
        <rect x="16" y="49" width="22" height="8" rx="2" fill="#141420" />
        {/* Left leg */}
        <g className="walk-leg-a">
          <rect x="16" y="56" width="8" height="24" rx="4" fill="#1a1a28" />
          <ellipse cx="20" cy="81" rx="6.5" ry="3" fill="#080808" />
        </g>
        {/* Right leg */}
        <g className="walk-leg-b">
          <rect x="30" y="56" width="8" height="24" rx="4" fill="#1a1a28" />
          <ellipse cx="34" cy="81" rx="6.5" ry="3" fill="#080808" />
        </g>
      </g>
    </svg>
  );
}

/* ── Stage 4: Professional ──────────────────────────────── */
function ProfessionalCharacter() {
  return (
    <svg viewBox="0 0 56 100" width="56" height="100" aria-hidden="true">
      {/* Head */}
      <circle cx="28" cy="11" r="10" fill="#e8d5be" />
      {/* Hair */}
      <path d="M18 9 Q19 1 28 1 Q37 1 38 9 Q35 4 28 4 Q21 4 18 9Z" fill="#1a0e06" />
      {/* Neck */}
      <rect x="25" y="21" width="6" height="4" fill="#e8d5be" />
      <g className="walk-body">
        {/* Suit jacket */}
        <path d="M14 26 L16 55 L40 55 L42 26 Q40 24 34 24 L28 27 L22 24 Q16 24 14 26Z" fill="#1a1e2e" />
        {/* White shirt */}
        <path d="M22 24 L28 27 L34 24 L33 21 L23 21Z" fill="#f0ece8" />
        {/* Tie — accent colour */}
        <path d="M26 24 L28 27 L30 24 L29.5 21 L26.5 21Z" fill="#818cf8" />
        {/* Left lapel */}
        <path d="M22 24 L14 36 L18 26Z" fill="#141828" />
        {/* Right lapel */}
        <path d="M34 24 L42 36 L38 26Z" fill="#141828" />
        {/* Left arm */}
        <g className="walk-arm-a">
          <rect x="5" y="26" width="10" height="22" rx="4" fill="#1a1e2e" />
          <ellipse cx="10" cy="49" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Right arm */}
        <g className="walk-arm-b">
          <rect x="41" y="26" width="10" height="22" rx="4" fill="#1a1e2e" />
          <ellipse cx="46" cy="49" rx="4" ry="3" fill="#e8d5be" />
        </g>
        {/* Trousers */}
        <rect x="16" y="54" width="24" height="8" rx="2" fill="#10121c" />
        {/* Left leg */}
        <g className="walk-leg-a">
          <rect x="16" y="61" width="9" height="26" rx="4" fill="#141620" />
          <ellipse cx="20" cy="88" rx="7" ry="3" fill="#06060a" />
        </g>
        {/* Right leg */}
        <g className="walk-leg-b">
          <rect x="31" y="61" width="9" height="26" rx="4" fill="#141620" />
          <ellipse cx="35" cy="88" rx="7" ry="3" fill="#06060a" />
        </g>
      </g>
    </svg>
  );
}

/* ── Exported component ─────────────────────────────────── */
export function Character({ stage, walking = false, flipped = false, height }: CharacterProps) {
  const CHARACTER_MAP = {
    1: ChildCharacter,
    2: StudentCharacter,
    3: DeveloperCharacter,
    4: ProfessionalCharacter,
  };

  const Comp = CHARACTER_MAP[stage];

  return (
    <div
      className={walking ? "char-walking" : ""}
      style={{
        transform: flipped ? "scaleX(-1)" : "scaleX(1)",
        display: "inline-block",
        height: height ? `${height}px` : "auto",
        filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.6))",
      }}
    >
      <Comp />
    </div>
  );
}
