"use client";

import { motion } from "framer-motion";
import { PROOF } from "@/data/content";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { LeetCodeIcon } from "@/components/ui/icons";
import { SOCIAL_LINKS, isLive } from "@/lib/config";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Odometer: every digit is a 0-9 reel that rolls to its value when scrolled into view. */
function Odometer({ value, suffix }: { value: string; suffix?: string }) {
  return (
    <motion.div
      className="flex items-end font-display leading-none text-accent"
      style={{ fontSize: "clamp(4.5rem, 11vw, 9rem)" }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      aria-label={value + (suffix ?? "")}
    >
      {value.split("").map((d, i) => (
        <span key={i} className="relative inline-block h-[1em] overflow-hidden" aria-hidden>
          <motion.span
            className="flex flex-col"
            custom={i}
            variants={{
              hidden: { y: "0%" },
              show: (n: number) => ({
                y: `${-Number(d) * 10}%`,
                transition: { duration: 1.4 + n * 0.25, delay: 0.1 + n * 0.08, ease: EASE },
              }),
            }}
          >
            {Array.from({ length: 10 }, (_, k) => (
              <span key={k} className="block h-[1em] text-center">
                {k}
              </span>
            ))}
          </motion.span>
        </span>
      ))}
      {suffix && <span className="ml-1 self-start">{suffix}</span>}
    </motion.div>
  );
}

/** An admit-one ticket stub: perforated, notched, dealt onto the page. */
const NOTCH =
  "radial-gradient(circle 11px at 112px 0, transparent 98%, #000), radial-gradient(circle 11px at 112px 100%, transparent 98%, #000)";

function Ticket({ s, i }: { s: (typeof PROOF.stamps)[number]; i: number }) {
  const [title, ...rest] = s.arc.split(" · ");
  const left = i % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, x: left ? -40 : 40, rotate: left ? -6 : 6 }}
      whileInView={{ opacity: 1, y: 0, x: 0, rotate: 0 }}
      whileHover={{ y: -6, rotate: left ? -1.2 : 1.2 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ type: "spring", stiffness: 140, damping: 18, delay: (i % 2) * 0.12 }}
      className="group"
    >
      <div
        className="relative flex min-h-[148px] bg-surface ring-1 ring-inset ring-line transition-colors group-hover:ring-accent/50"
        style={{
          WebkitMaskImage: NOTCH,
          maskImage: NOTCH,
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
          borderRadius: 14,
        }}
      >
        {/* stub */}
        <div className="relative flex w-[112px] shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-line px-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">Admit one</span>
          <span
            className={`mt-2 font-display leading-none text-accent transition-transform duration-300 group-hover:scale-110 ${
              s.value.length >= 5 ? "text-3xl" : s.value.length === 4 ? "text-4xl" : "text-5xl"
            }`}
          >
            {s.value}
          </span>
        </div>

        {/* body */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">{s.year}</p>
            <h4 className="mt-2 text-lg font-semibold leading-snug">{title}</h4>
            {rest.length > 0 && <p className="mt-1 text-sm text-muted">{rest.join(" · ")}</p>}
          </div>
          {/* barcode */}
          <div
            aria-hidden
            className="h-5 opacity-40 transition-opacity group-hover:opacity-80"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, var(--color-fg) 0 2px, transparent 2px 5px, var(--color-fg) 5px 6px, transparent 6px 11px, var(--color-fg) 11px 14px, transparent 14px 17px)",
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function Proof() {
  return (
    <section id="proof" className="relative mx-auto max-w-[1400px] px-6 py-28 md:px-12 md:py-32">
      <SectionHead index="04" title="Proof" kicker="Problem solving & recognition" />

      {/* Scoreboard */}
      <Reveal>
        <div className="mb-6 flex items-center gap-3 text-muted">
          <LeetCodeIcon size={18} />
          <span className="font-mono text-xs uppercase tracking-[0.25em]">LeetCode scoreboard</span>
          {isLive(SOCIAL_LINKS.leetcode) && (
            <a href={SOCIAL_LINKS.leetcode} target="_blank" rel="noreferrer" className="ml-auto text-xs text-accent hover:underline">
              Profile ↗
            </a>
          )}
        </div>
      </Reveal>
      <div className="grid divide-y divide-line border-y border-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {PROOF.leetcode.map((s) => (
          <div key={s.label} className="px-0 py-8 md:px-8 md:first:pl-0 md:last:pr-0">
            <Odometer value={s.value} suffix={"suffix" in s ? s.suffix : undefined} />
            <p className="mt-4 text-sm font-medium">{s.label}</p>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">{s.note}</p>
          </div>
        ))}
      </div>

      {/* Ticket wall */}
      <Reveal className="mb-10 mt-24 flex items-end justify-between">
        <h3 className="font-display text-3xl uppercase md:text-4xl">Tickets collected</h3>
        <p className="hidden font-mono text-xs uppercase tracking-[0.25em] text-muted sm:block">Each one earned the hard way</p>
      </Reveal>
      <div className="grid gap-x-6 gap-y-8 md:grid-cols-2">
        {PROOF.stamps.map((s, i) => (
          <Ticket key={s.arc} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}
