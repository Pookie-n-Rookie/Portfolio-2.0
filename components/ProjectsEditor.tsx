"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, GitBranch } from "lucide-react";
import { DOMAINS, type DomainId, type Project } from "@/data/content";

type Line =
  | { k: "blank" }
  | { k: "h1" | "h2" | "quote" | "li" | "stat" | "comment"; text: string }
  | { k: "stack"; items: string[] }
  | { k: "link"; label: string; href: string };

const slug = (p: Project) => p.id + ".md";
const pretty = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");

function toLines(p: Project): Line[] {
  const L: Line[] = [{ k: "h1", text: p.title }];
  if (p.award) L.push({ k: "comment", text: `★ ${p.award}` });
  L.push({ k: "blank" }, { k: "quote", text: p.summary }, { k: "blank" }, { k: "h2", text: "Highlights" });
  p.highlights.forEach((h) => L.push({ k: "li", text: h }));
  L.push({ k: "blank" }, { k: "h2", text: "Impact" });
  p.metrics.forEach((m) => L.push({ k: "stat", text: m }));
  L.push({ k: "blank" }, { k: "h2", text: "Stack" }, { k: "stack", items: p.stack }, { k: "blank" }, { k: "h2", text: "Links" });
  if (p.github) L.push({ k: "link", label: "source", href: p.github });
  if (p.demo) L.push({ k: "link", label: "live", href: p.demo });
  if (!p.github && !p.demo) L.push({ k: "comment", text: "private for now. Ask me about it." });
  return L;
}

function Row({ line }: { line: Line }) {
  switch (line.k) {
    case "blank":
      return <span>&nbsp;</span>;
    case "h1":
      return (
        <span>
          <span className="text-accent"># </span>
          <span className="font-display text-3xl uppercase tracking-wide md:text-4xl">{line.text}</span>
        </span>
      );
    case "h2":
      return (
        <span>
          <span className="text-accent/70">## </span>
          <span className="font-semibold">{line.text}</span>
        </span>
      );
    case "comment":
      return <span className="italic text-muted">{"// "}{line.text}</span>;
    case "quote":
      return (
        <span className="text-fg/80">
          <span className="text-accent/70">{"> "}</span>
          {line.text}
        </span>
      );
    case "li":
      return (
        <span className="text-fg/90">
          <span className="text-accent">- </span>
          {line.text}
        </span>
      );
    case "stat":
      return (
        <span className="text-accent">
          ✓ {line.text}
        </span>
      );
    case "stack":
      return (
        <span className="text-muted">
          stack = [
          {line.items.map((s, i) => (
            <span key={s}>
              <span className="text-fg">&quot;{s}&quot;</span>
              {i < line.items.length - 1 && ", "}
            </span>
          ))}
          ]
        </span>
      );
    case "link":
      return (
        <span>
          <span className="text-accent">→ </span>
          <span className="text-muted">{line.label}: </span>
          <a href={line.href} target="_blank" rel="noreferrer" className="text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">
            {pretty(line.href)}
          </a>
        </span>
      );
  }
}

export function ProjectsEditor({ projects: all }: { projects: Project[] }) {
  const [active, setActive] = useState<DomainId | null>(null);
  const [sel, setSel] = useState(all[0]?.id);

  const projects = active ? all.filter((p) => p.domains.includes(active)) : all;
  const domain = DOMAINS.find((d) => d.id === active);
  const cur = projects.find((p) => p.id === sel) ?? projects[0];
  if (!cur) return null;

  const idx = projects.indexOf(cur);
  const lines = toLines(cur);
  const move = (d: number) => {
    const n = projects[(idx + d + projects.length) % projects.length];
    setSel(n.id);
  };
  const domains = cur.domains.map((d) => DOMAINS.find((x) => x.id === d)?.label).filter(Boolean);

  return (
    <div
      className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_30px_80px_-40px_rgba(43,220,130,0.25)]"
      onKeyDown={(e) => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        move(e.key === "ArrowDown" ? 1 : -1);
      }}
    >
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-line bg-bg/60 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]/80" />
        <span className="size-3 rounded-full bg-[#febc2e]/80" />
        <span className="size-3 rounded-full bg-accent/80" />
        <p className="mx-auto font-mono text-xs text-muted">swarnendu — projects/{slug(cur)}</p>
        <span className="hidden font-mono text-[11px] text-muted sm:block">↑ ↓ to browse</span>
      </div>

      {/* filter bar: pick a domain, the file tree below updates right here */}
      <div className="border-b border-line bg-bg/30 px-3 py-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <span className="shrink-0 pl-1 pr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">filter</span>
          {[{ id: null, label: "All", n: all.length }, ...DOMAINS.map((d) => ({ id: d.id as DomainId | null, label: d.label, n: all.filter((p) => p.domains.includes(d.id)).length }))].map((c) => {
            const on = active === c.id;
            return (
              <button
                key={c.label}
                onClick={() => setActive(c.id)}
                data-cursor="Filter"
                aria-pressed={on}
                className={`shrink-0 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  on ? "border-accent bg-accent text-bg" : "border-line text-muted hover:border-accent/60 hover:text-fg"
                }`}
              >
                {c.label} <span className={on ? "text-bg/70" : "text-muted/60"}>{c.n}</span>
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active ?? "all"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 px-1 font-mono text-xs"
          >
            <span className="text-muted">{"// "}{domain ? domain.blurb : "Everything below is clickable. Filter by what you're hiring for."}</span>
            {domain?.tools.map((t) => (
              <span key={t} className="rounded border border-line px-2 py-0.5 text-fg/90">
                {t}
              </span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid lg:grid-cols-[250px_1fr]">
        {/* explorer */}
        <div className="border-b border-line bg-bg/40 lg:border-b-0 lg:border-r">
          <p className="hidden px-4 pb-2 pt-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted lg:block">Explorer</p>
          <p className="hidden px-4 pb-2 font-mono text-xs text-fg/80 lg:block">▾ projects/</p>
          <div className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-visible lg:p-2 lg:pt-0">
            {projects.map((p) => {
              const on = p.id === cur.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setSel(p.id)}
                  data-cursor="Open"
                  aria-current={on}
                  className={`group relative flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-left font-mono text-xs transition-colors lg:w-full ${
                    on ? "bg-surface-2 text-accent" : "text-muted hover:bg-surface-2/60 hover:text-fg"
                  }`}
                >
                  {on && <motion.span layoutId="file-marker" className="absolute inset-y-1 left-0 w-0.5 rounded bg-accent" />}
                  <FileText size={13} className="shrink-0" />
                  <span className="truncate">{slug(p)}</span>
                  <span className="ml-auto hidden text-[10px] opacity-60 lg:block">{p.year}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* editor */}
        <div className="min-w-0">
          <div className="flex border-b border-line bg-bg/30 font-mono text-xs">
            <span className="flex items-center gap-2 border-r border-line border-t-2 border-t-accent bg-surface px-4 py-2.5 text-fg">
              <FileText size={13} className="text-accent" /> {slug(cur)}
            </span>
          </div>

          <div key={cur.id} className="min-h-[480px] px-2 py-5 font-mono text-[13px] leading-7 md:px-4 md:text-sm md:leading-8">
            {lines.map((l, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.3 }}
                className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 md:grid-cols-[3rem_1fr]"
              >
                <span className="select-none text-right text-xs text-muted/50">{i + 1}</span>
                <div className="min-w-0 break-words">
                  <Row line={l} />
                  {i === lines.length - 1 && <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" aria-hidden />}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* status bar */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 bg-accent px-4 py-1.5 font-mono text-[11px] font-medium text-bg">
        <span className="inline-flex items-center gap-1.5">
          <GitBranch size={12} /> main
        </span>
        <span>{cur.year}</span>
        <span className="truncate">{domains.join(" · ")}</span>
        <span className="ml-auto hidden sm:block">
          {idx + 1}/{projects.length} · Markdown · UTF-8
        </span>
      </div>
    </div>
  );
}
