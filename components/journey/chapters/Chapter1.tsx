"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Character } from "@/components/journey/Character";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Fixed star positions (no random, deterministic) */
const STARS = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 7.3 + 3.1) % 100}%`,
  top: `${(i * 5.9 + 2) % 42}%`,
  size: i % 3 === 0 ? 2 : 1.2,
  opacity: 0.25 + (i % 4) * 0.1,
}));

const TREES = [
  { x: 2,  h: 19, w: 2.8 },
  { x: 7,  h: 24, w: 3.2 },
  { x: 12, h: 16, w: 2.4 },
  { x: 16, h: 21, w: 2.6 },
  { x: 75, h: 22, w: 3.0 },
  { x: 80, h: 18, w: 2.5 },
  { x: 85, h: 26, w: 3.4 },
  { x: 90, h: 20, w: 2.8 },
  { x: 94, h: 15, w: 2.2 },
];

function TreeSilhouette({ x, h, w }: { x: number; h: number; w: number }) {
  return (
    <div
      className="absolute"
      style={{ left: `${x}%`, bottom: "10.5%", width: `${w}%`, height: `${h}%` }}
      aria-hidden="true"
    >
      {/* Trunk */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-[#0a0f0a]" style={{ width: "22%", height: "18%" }} />
      {/* Three pine tiers */}
      {[{ w: "50%", h: "42%", b: "14%", bg: "#0d130d" }, { w: "72%", h: "40%", b: "10%", bg: "#0a100a" }, { w: "98%", h: "42%", b: "7%", bg: "#080d08" }].map((tier, i) => (
        <div
          key={i}
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            width: tier.w, height: tier.h, bottom: tier.b,
            backgroundColor: tier.bg,
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
          }}
        />
      ))}
    </div>
  );
}

export function Chapter1({ onVisible }: { onVisible: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  /* Character x movement */
  const charLeft = useTransform(scrollYProgress, [0, 1], ["8%", "68%"]);

  /* Parallax layers */
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const mgY = useTransform(scrollYProgress, [0, 1], ["0%", "-9%"]);

  /* Content reveal + hide */
  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.25, 0.75, 0.9], [0, 1, 1, 0]);
  const contentY = useTransform(scrollYProgress, [0.1, 0.25], [24, 0]);

  /* Chapter exit fade */
  const sectionOpacity = useTransform(scrollYProgress, [0.88, 1], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 60%",
        onEnter: onVisible,
      });
    });
    return () => ctx.revert();
  }, [onVisible]);

  return (
    <section ref={sectionRef} id="ch1" style={{ height: "300vh" }}>
      <motion.div className="chapter-scene" style={{ opacity: sectionOpacity }}>

        {/* ── Sky ── */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            y: bgY,
            background: "linear-gradient(180deg, #060414 0%, #180d30 18%, #3a1848 34%, #7a3660 50%, #be4a30 66%, #e8782c 80%, #f5be55 93%, #fde68a 100%)",
          }}
        />

        {/* Stars */}
        <motion.div aria-hidden="true" className="absolute inset-0" style={{ y: bgY }}>
          {STARS.map((s, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{ left: s.left, top: s.top, width: s.size, height: s.size, opacity: s.opacity }}
            />
          ))}
          {/* Moon */}
          <div
            className="absolute rounded-full"
            style={{
              width: 36, height: 36, left: "78%", top: "9%",
              background: "radial-gradient(circle at 38% 38%, #fff9e8 0%, #f5d980 55%, #e6be5a 100%)",
              boxShadow: "0 0 28px 8px rgba(245,215,120,0.18)",
            }}
          />
        </motion.div>

        {/* Distant hills */}
        <motion.div aria-hidden="true" className="absolute w-full" style={{ bottom: "26%", height: "42%", y: bgY }}>
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,320 C140,200 280,160 440,180 C600,200 720,140 900,160 C1080,180 1260,220 1440,195 L1440,400 L0,400Z" fill="#1c0d30" opacity="0.65" />
            <path d="M0,350 C100,270 220,240 380,255 C540,270 680,220 860,238 C1040,256 1220,270 1440,250 L1440,400 L0,400Z" fill="#28181e" opacity="0.75" />
          </svg>
        </motion.div>

        {/* Midground hills + trees */}
        <motion.div aria-hidden="true" className="absolute w-full" style={{ bottom: "10%", height: "32%", y: mgY }}>
          <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,230 C80,170 170,150 280,165 C390,180 500,145 640,158 C780,171 920,145 1060,160 C1200,175 1340,195 1440,178 L1440,300 L0,300Z" fill="#1a3a1a" />
          </svg>
        </motion.div>

        {/* Trees */}
        {TREES.map((t, i) => <TreeSilhouette key={i} {...t} />)}

        {/* Ground */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0"
          style={{ height: "11%", background: "linear-gradient(to bottom, #2a4a2a, #1a3a1a)" }}
        />

        {/* Fireflies */}
        {[16, 32, 51, 68, 83].map((left, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute rounded-full bg-yellow-200/60"
            style={{
              width: 3, height: 3,
              left: `${left}%`, bottom: `${14 + i * 3}%`,
              animation: `float-pulse ${2.2 + i * 0.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
              filter: "blur(1px)",
              boxShadow: "0 0 6px 2px rgba(255,255,180,0.5)",
            }}
          />
        ))}

        {/* Character */}
        <motion.div
          className="absolute"
          style={{ left: charLeft, bottom: "10.5%", zIndex: 10, transform: "translateX(-50%)" }}
        >
          <Character stage={1} walking height={58} />
        </motion.div>

        {/* Chapter title */}
        <div ref={titleRef} className="absolute top-16 left-0 right-0 flex justify-center pointer-events-none">
          <div className="text-center">
            <p className="hud-text text-[8px] text-white/20 mb-2">Chapter I</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white/40 tracking-tight">The Beginning</h2>
          </div>
        </div>

        {/* Content panel */}
        <motion.div
          ref={contentRef}
          className="absolute left-1/2 -translate-x-1/2 bottom-[22%] w-full max-w-sm px-6 pointer-events-none"
          style={{ opacity: contentOpacity, y: contentY }}
        >
          <div className="bg-black/50 backdrop-blur-sm border border-white/[0.07] p-5 rounded-sm">
            <p className="hud-text text-[8px] text-white/30 mb-3">Origin</p>
            <p className="text-sm text-white/65 leading-relaxed">
              Every engineer starts somewhere — with a spark of curiosity, a first question,
              a fascination with how things work.
            </p>
            <p className="text-sm text-white/40 leading-relaxed mt-3">
              This is the beginning of that story.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
