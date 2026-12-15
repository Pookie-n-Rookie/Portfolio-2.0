"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { DOMAINS } from "@/data/content";
import { SOCIAL_LINKS, isLive } from "@/lib/config";

const FIRST = "warnendu".split("");
const LAST = "anerjee".split("");
const SPARKS = 26;

function Chars({ chars }: { chars: string[] }) {
  return (
    <>
      {chars.map((c, i) => (
        <span key={i} data-rest className="inline-block">
          {c}
        </span>
      ))}
    </>
  );
}

const ROLES = [
  "Full-Stack Developer",
  "Data Scientist",
  "MLOps / AIOps Engineer",
  "Low-Latency Developer",
  "Agent Whisperer",
  "Production-Incident Therapist",
  "Whatever Your Job Post Says",
];

function RoleCycler() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="flex flex-wrap items-center gap-x-3 font-mono text-xs uppercase tracking-[0.2em] text-muted md:text-sm">
      <span>Also answers to</span>
      <span className="relative inline-block h-6 min-w-[18rem] overflow-hidden align-middle text-accent">
        <AnimatePresence initial={false}>
          <motion.span
            key={ROLES[i]}
            className="absolute left-0 top-0 whitespace-nowrap"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {ROLES[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </p>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const shake = useRef<HTMLDivElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const bRef = useRef<HTMLSpanElement>(null);
  const flash = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const finishRef = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(true);

  useLayoutEffect(() => {
    const el = root.current!;
    const html = document.documentElement;
    const S = sRef.current!;
    const B = bRef.current!;

    const finish = () => {
      html.dataset.intro = "done";
      setPlaying(false);
      window.dispatchEvent(new Event("intro-done"));
    };
    finishRef.current = finish;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(S, { rotation: -8 });
      gsap.set(B, { rotation: 6 });
      gsap.set([shake.current, "[data-fade]"], { opacity: 1 });
      finish();
      return;
    }

    html.dataset.intro = "playing";

    const ctx = gsap.context(() => {
      const rest = gsap.utils.toArray<HTMLElement>("[data-rest]");
      const fades = gsap.utils.toArray<HTMLElement>("[data-fade]");
      const sparks = gsap.utils.toArray<HTMLElement>("[data-spark]");
      const ghostsS = gsap.utils.toArray<HTMLElement>('[data-ghost="s"]');
      const ghostsB = gsap.utils.toArray<HTMLElement>('[data-ghost="b"]');

      // Measure final layout with no transforms applied.
      gsap.set([S, B], { clearProps: "transform" });
      const rr = el.getBoundingClientRect();
      const cx = rr.left + rr.width / 2;
      const cy = rr.top + rr.height / 2;
      const info = (n: HTMLElement) => {
        const r = n.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width };
      };
      const s = info(S);
      const b = info(B);
      const restPos = rest.map(info);

      // Where each letter sits at the moment of impact (touching, on the centre line).
      const hitS = { x: cx - s.w * 0.48 - s.x, y: cy - s.y };
      const hitB = { x: cx + b.w * 0.48 - b.x, y: cy - b.y };
      const offX = Math.max(window.innerWidth * 0.75, 500);
      const drop = Math.min(window.innerHeight * 0.34, 320);

      gsap.set(shake.current, { opacity: 1 });
      gsap.set([rest, fades], { opacity: 0 });
      gsap.set([flash.current, ring.current, sparks, ghostsS, ghostsB], { opacity: 0 });
      gsap.set(sparks, { xPercent: -50, yPercent: -50 });

      const burst = sparks.map((_, i) => {
        const a = (i / SPARKS) * Math.PI * 2 + gsap.utils.random(-0.25, 0.25);
        const d = gsap.utils.random(120, Math.min(window.innerWidth * 0.42, 420));
        return { x: Math.cos(a) * d, y: Math.sin(a) * d * 0.8, r: gsap.utils.random(-260, 260) };
      });

      const tl = gsap.timeline({ onComplete: finish });
      tlRef.current = tl;

      // 1. Approach: each letter arcs in (x accelerates, y settles early) with a ghost trail.
      const FLY = 1.25;
      const fly = (
        target: HTMLElement,
        from: { x: number; y: number; rotation: number },
        to: { x: number; y: number; rotation: number },
        at: number,
        alpha?: number,
      ) => {
        tl.fromTo(target, { x: from.x }, { x: to.x, duration: FLY, ease: "power3.in" }, at)
          .fromTo(target, { y: from.y }, { y: to.y, duration: FLY, ease: "power2.out" }, at)
          .fromTo(target, { rotation: from.rotation }, { rotation: to.rotation, duration: FLY, ease: "power2.inOut" }, at);
        if (alpha !== undefined) tl.fromTo(target, { opacity: 0 }, { opacity: alpha, duration: 0.2, immediateRender: false }, at);
      };
      const sFrom = { x: hitS.x - offX, y: hitS.y - drop, rotation: -240 };
      const bFrom = { x: hitB.x + offX, y: hitB.y + drop, rotation: 240 };
      const sTo = { ...hitS, rotation: -14 };
      const bTo = { ...hitB, rotation: 12 };
      fly(S, sFrom, sTo, 0.3);
      fly(B, bFrom, bTo, 0.3);
      ghostsS.forEach((g, k) => fly(g, sFrom, sTo, 0.3 + (k + 1) * 0.07, 0.34 - k * 0.1));
      ghostsB.forEach((g, k) => fly(g, bFrom, bTo, 0.3 + (k + 1) * 0.07, 0.34 - k * 0.1));

      const HIT = 0.3 + FLY;
      tl.addLabel("hit", HIT)
        .set([ghostsS, ghostsB], { opacity: 0 }, HIT)
        // 2. Impact: squash, white-hot flash, shockwave, sparks, shake
        .to([S, B], { scaleX: 1.12, scaleY: 0.88, duration: 0.08, ease: "power2.out" }, HIT)
        .fromTo(flash.current, { opacity: 0 }, { opacity: 0.95, duration: 0.05, immediateRender: false }, HIT)
        .to(flash.current, { opacity: 0, duration: 0.8, ease: "power2.out" }, HIT + 0.05)
        .fromTo(
          ring.current,
          { scale: 0.1, opacity: 1 },
          { scale: 6, opacity: 0, duration: 1.1, ease: "power2.out", immediateRender: false },
          HIT,
        )
        .fromTo(
          sparks,
          { x: 0, y: 0, opacity: 1, scale: 1, rotation: 0 },
          {
            x: (i: number) => burst[i].x,
            y: (i: number) => burst[i].y,
            rotation: (i: number) => burst[i].r,
            opacity: 0,
            scale: 0.2,
            duration: 1.2,
            ease: "power3.out",
            immediateRender: false,
          },
          HIT,
        )
        .to(
          shake.current,
          { keyframes: { x: [0, -22, 18, -12, 7, 0], y: [0, 10, -12, 7, -3, 0] }, duration: 0.55, ease: "none" },
          HIT,
        )
        // 3. Hit-stop beat, then recoil: both letters bounce out to their places, tilted
        .to(S, { x: 0, y: 0, rotation: -8, scaleX: 1, scaleY: 1, duration: 1.05, ease: "back.out(1.5)" }, HIT + 0.14)
        .to(B, { x: 0, y: 0, rotation: 6, scaleX: 1, scaleY: 1, duration: 1.05, ease: "back.out(1.5)" }, HIT + 0.14)
        // 4. The rest of the name is shrapnel from the blast, snapping into place letter by letter
        .fromTo(
          rest,
          {
            x: (i: number) => cx - restPos[i].x + gsap.utils.random(-90, 90),
            y: (i: number) => cy - restPos[i].y + gsap.utils.random(-90, 90),
            rotation: () => gsap.utils.random(-200, 200),
            scale: 0.25,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: "expo.out",
            stagger: { each: 0.04, from: "start" },
            immediateRender: false,
          },
          HIT + 0.22,
        )
        // 5. Everything else settles in
        .fromTo(
          fades,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, immediateRender: false },
          ">-0.5",
        );
    }, el);

    return () => {
      ctx.revert();
      html.dataset.intro = "done";
    };
  }, []);

  const skip = () => {
    const tl = tlRef.current;
    if (!tl) return;
    tl.progress(1, true);
    finishRef.current();
  };

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-svh flex-col justify-center overflow-hidden px-6 md:px-12"
    >
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />

      {/* Impact effects */}
      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden>
        <div
          ref={flash}
          className="absolute inset-0 opacity-0"
          style={{ background: "radial-gradient(circle at 50% 50%, rgba(43,220,130,0.55), transparent 55%)" }}
        />
        <div
          ref={ring}
          className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent opacity-0"
        />
        <div className="absolute left-1/2 top-1/2">
          {Array.from({ length: SPARKS }).map((_, i) => (
            <span
              key={i}
              data-spark
              className="absolute block h-1 w-5 rounded-full bg-accent opacity-0"
              style={{ boxShadow: "0 0 12px rgba(43,220,130,0.9)" }}
            />
          ))}
        </div>
      </div>

      <div ref={shake} className="relative z-20 mx-auto w-full max-w-[1400px] opacity-0">
        <p data-fade className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-muted md:text-sm">
          <span className="text-accent">●</span>&nbsp; The <span className="text-accent">&ldquo;I&apos;ll figure it out&rdquo;</span> engineer
          <span aria-hidden className="ml-1 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-accent" />
        </p>

        <h1
          aria-label="Swarnendu Banerjee"
          className="font-display uppercase leading-[0.88] tracking-tight text-fg"
          style={{ fontSize: "clamp(4rem, 17vw, 15rem)" }}
        >
          <span className="block whitespace-nowrap" aria-hidden>
            <span className="relative inline-block">
              {[0, 1, 2].map((k) => (
                <span key={k} data-ghost="s" className="absolute inset-0 inline-block text-accent opacity-0">S</span>
              ))}
              <span ref={sRef} className="relative inline-block text-accent will-change-transform">
                S
              </span>
            </span>
            <Chars chars={FIRST} />
          </span>
          <span className="block whitespace-nowrap" aria-hidden>
            <span className="relative inline-block">
              {[0, 1, 2].map((k) => (
                <span key={k} data-ghost="b" className="absolute inset-0 inline-block text-accent opacity-0">B</span>
              ))}
              <span ref={bRef} className="relative inline-block text-accent will-change-transform">
                B
              </span>
            </span>
            <Chars chars={LAST} />
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div data-fade className="max-w-2xl space-y-5">
            <p className="text-lg leading-relaxed text-muted md:text-xl">
              Specialist in one role? Nope. Specialist in <span className="text-fg">getting the job done properly</span>?
              Guaranteed. Models, pipelines, interfaces, 3 a.m. incidents: hand me the problem, I&apos;ll hand back a
              working thing.
            </p>
            <RoleCycler />
          </div>
          <div data-fade className="flex flex-wrap gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
            >
              See my work
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
            >
              Talk to me <ArrowUpRight size={16} />
            </a>
            {isLive(SOCIAL_LINKS.resume) && (
              <a
                href={SOCIAL_LINKS.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold transition-colors hover:border-accent hover:text-accent"
              >
                Resume <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Domain ticker */}
      <div data-fade className="absolute inset-x-0 bottom-0 z-20 overflow-hidden border-t border-line py-4 opacity-0">
        <div className="marquee font-mono text-xs uppercase tracking-[0.3em] text-muted">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
              {DOMAINS.map((d) => (
                <span key={d.id + k} className="flex items-center">
                  <span className="px-8">{d.label}</span>
                  <span className="text-accent">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {playing && (
        <button
          onClick={skip}
          className="absolute right-6 top-5 z-30 inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-4 py-2 font-mono text-[11px] uppercase tracking-widest text-muted backdrop-blur transition-colors hover:border-accent hover:text-accent md:right-12"
        >
          Skip intro <span aria-hidden>→</span>
        </button>
      )}
    </section>
  );
}
