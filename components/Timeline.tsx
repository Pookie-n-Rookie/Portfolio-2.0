"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TIMELINE, type TimelineKind } from "@/data/content";
import { SectionHead } from "@/components/ui/Reveal";

const KIND: Record<TimelineKind, string> = {
  work: "Experience",
  education: "Education",
  award: "Award",
  build: "Build",
  lead: "Leadership",
};

const yearOf = (when: string) => when.match(/\d{4}/g)?.at(-1) ?? "";

export function Timeline() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  // The entry nearest the middle of the viewport is "active".
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = TIMELINE[active];

  return (
    <section id="timeline" className="relative mx-auto max-w-[1400px] px-6 py-28 md:px-12 md:py-32">
      <SectionHead index="03" title="Timeline" kicker="The journey so far" />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* Sticky year: changes as you scroll */}
        <div className="hidden lg:block">
          <div className="sticky top-32">
            <div className="relative h-[clamp(8rem,17vw,15rem)] overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={yearOf(current.when)}
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-100%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[clamp(8rem,17vw,15rem)] leading-[0.95] text-accent"
                >
                  {yearOf(current.when)}
                </motion.p>
              </AnimatePresence>
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.25em] text-muted">
              {String(active + 1).padStart(2, "0")} / {String(TIMELINE.length).padStart(2, "0")} · {KIND[current.kind]}
            </p>
            {/* progress ticks */}
            <div className="mt-6 flex gap-1.5">
              {TIMELINE.map((t, i) => (
                <span
                  key={t.title}
                  className={`h-1 flex-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-accent" : "bg-line"}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Entries */}
        <ol>
          {TIMELINE.map((t, i) => (
            <li
              key={t.when + t.title}
              ref={(el) => {
                refs.current[i] = el;
              }}
              data-i={i}
              className={`border-t border-line py-10 transition-opacity duration-500 md:py-14 ${
                i === active ? "opacity-100" : "opacity-40"
              }`}
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]">
                <span className="text-accent">{t.when}</span>
                <span className="text-muted">· {KIND[t.kind]}</span>
              </div>
              <h3 className="mt-4 font-display text-3xl uppercase leading-[1.05] md:text-5xl">{t.title}</h3>
              <p className="mt-3 text-muted">{t.org}</p>
              {t.body && <p className="mt-5 max-w-xl leading-relaxed text-fg/80">{t.body}</p>}
            </li>
          ))}
          <li className="border-t border-line" aria-hidden />
        </ol>
      </div>
    </section>
  );
}
