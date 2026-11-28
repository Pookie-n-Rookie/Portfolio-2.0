interface DotGridProps {
  rows?:   number;
  cols?:   number;
  size?:   number;
  gap?:    number;
  color?:  string;
  opacity?: number;
}

export function DotGrid({
  rows    = 6,
  cols    = 9,
  size    = 3,
  gap     = 7,
  color   = "#C8102E",
  opacity = 0.35,
}: DotGridProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, ${size}px)`,
        gap,
        width: "fit-content",
      }}
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <div
          key={i}
          style={{
            width: size,
            height: size,
            borderRadius: "50%",
            background: color,
            opacity,
          }}
        />
      ))}
    </div>
  );
}
