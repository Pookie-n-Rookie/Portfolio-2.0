"use client";

import { motion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ index, title, kicker }: { index: string; title: string; kicker?: string }) {
  return (
    <div className="mb-14 md:mb-20">
      <Reveal>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {index} — {kicker ?? title}
        </p>
      </Reveal>
      <h2 aria-label={title} className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">
        {/* Trigger from the (unclipped) parent; clipped children would never intersect. */}
        <motion.span
          className="block overflow-hidden pb-[0.1em]"
          aria-hidden
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -80px 0px" }}
        >
          {title.split("").map((c, i) => (
            <motion.span
              key={i}
              className="inline-block"
              custom={i}
              variants={{
                hidden: { y: "115%", rotate: 8 },
                show: (n: number) => ({
                  y: 0,
                  rotate: 0,
                  transition: { duration: 0.7, delay: 0.1 + n * 0.045, ease: [0.22, 1, 0.36, 1] },
                }),
              }}
            >
              {c === " " ? "\u00A0" : c}
            </motion.span>
          ))}
        </motion.span>
      </h2>
    </div>
  );
}
