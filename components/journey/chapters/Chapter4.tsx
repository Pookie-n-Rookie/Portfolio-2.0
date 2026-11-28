"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Character } from "@/components/journey/Character";
import { Calendar } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    id: 1, type: "Internship", role: "Role / Position Title", company: "Company Name",
    period: "Month Year — Month Year",
    points: ["Brief description of key contributions and responsibilities.", "Impact metric or technical achievement."],
    tags: ["Python", "SQL", "React"],
  },
  {
    id: 2, type: "Research", role: "Role / Position Title", company: "Company / Research Lab",
    period: "Month Year — Month Year",
    points: ["Brief description of key contributions.", "Impact metric or technical achievement."],
    tags: ["Machine Learning", "PyTorch"],
  },
  {
    id: 3, type: "Part-time", role: "Role / Position Title", company: "Organization Name",
    period: "Month Year — Present",
    points: ["Brief description of key contributions."],
    tags: ["Web Development", "TypeScript"],
  },
];

export function Chapter4({ onVisible }: { onVisible: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const charLeft = useTransform(scrollYProgress, [0, 1], ["8%", "65%"]);
  const cityY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  const timelineOpacity = useTransform(scrollYProgress, [0.1, 0.28, 0.82, 0.92], [0, 1, 1, 0]);
  const timelineY = useTransform(scrollYProgress, [0.1, 0.28], [20, 0]);

  const sectionOpacity = useTransform(scrollYProgress, [0.9, 1], [1, 0]);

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
    <section ref={sectionRef} id="ch4" style={{ height: "320vh" }}>
      <motion.div className="chapter-scene" style={{ opacity: sectionOpacity }}>

        {/* ── Modern office environment ── */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #060608 0%, #0a0a10 60%, #080810 100%)" }}
        />

        {/* Subtle blue ambience */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 60% 40% at 50% 100%, rgba(60,70,140,0.08) 0%, transparent 70%)" }}
        />

        {/* Large panoramic city window */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0"
          style={{ height: "58%", y: cityY, borderBottom: "1px solid #14141e" }}
        >
          {/* Sky */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(180deg, #060410 0%, #0d0820 35%, #1a1030 65%, #2a1840 100%)",
            }}
          />
          {/* Cityscape silhouette */}
          <div className="absolute bottom-0 left-0 right-0" style={{ height: "60%" }}>
            <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="w-full h-full">
              {/* Buildings far */}
              <rect x="40" y="120" width="30" height="180" fill="#0d0d14" />
              <rect x="80" y="80" width="22" height="220" fill="#0a0a12" />
              <rect x="115" y="100" width="40" height="200" fill="#0d0d16" />
              <rect x="168" y="60" width="28" height="240" fill="#0a0a12" />
              <rect x="210" y="90" width="50" height="210" fill="#0d0d14" />
              <rect x="275" y="110" width="35" height="190" fill="#0a0a12" />
              <rect x="340" y="70" width="45" height="230" fill="#0e0e18" />
              <rect x="400" y="130" width="25" height="170" fill="#0a0a12" />
              <rect x="440" y="85" width="55" height="215" fill="#0d0d16" />
              <rect x="510" y="50" width="30" height="250" fill="#0a0a12" />
              <rect x="560" y="100" width="40" height="200" fill="#0d0d14" />
              <rect x="620" y="75" width="60" height="225" fill="#0e0e18" />
              <rect x="700" y="90" width="35" height="210" fill="#0a0a12" />
              <rect x="760" y="55" width="45" height="245" fill="#0d0d16" />
              <rect x="830" y="110" width="30" height="190" fill="#0a0a12" />
              <rect x="880" y="70" width="50" height="230" fill="#0d0d14" />
              <rect x="950" y="95" width="35" height="205" fill="#0e0e18" />
              <rect x="1010" y="80" width="45" height="220" fill="#0a0a12" />
              <rect x="1075" y="115" width="28" height="185" fill="#0d0d14" />
              <rect x="1120" y="65" width="52" height="235" fill="#0a0a12" />
              <rect x="1200" y="90" width="40" height="210" fill="#0d0d16" />
              <rect x="1260" y="75" width="30" height="225" fill="#0e0e18" />
              <rect x="1310" y="105" width="55" height="195" fill="#0a0a12" />
              <rect x="1385" y="80" width="35" height="220" fill="#0d0d14" />
              {/* Lit windows */}
              {Array.from({ length: 50 }, (_, i) => ({
                x: 44 + (i * 28.1) % 1370,
                y: 65 + (i * 19.3) % 200,
                w: 5, h: 4,
                opacity: 0.25 + (i % 5) * 0.1,
                color: i % 7 === 0 ? "#b0c0ff" : i % 5 === 0 ? "#ffd080" : "#a8b8e8",
              })).map((w, i) => (
                <rect key={i} x={w.x} y={w.y} width={w.w} height={w.h} fill={w.color} opacity={w.opacity} />
              ))}
            </svg>
          </div>
          {/* Window frame divisions */}
          <div className="absolute inset-x-[8%] inset-y-0 border-x border-[#14141e]/50" />
          <div className="absolute inset-x-[33%] inset-y-0 border-x border-[#14141e]/30" />
        </motion.div>

        {/* Floor */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0"
          style={{ height: "22%", background: "linear-gradient(to bottom, #0e0e18, #07070c)" }}
        />
        {/* Floor reflection line */}
        <div className="absolute left-0 right-0 h-px bg-[#1a1a28]/40" style={{ bottom: "22%" }} />

        {/* Character */}
        <motion.div
          className="absolute"
          style={{ left: charLeft, bottom: "22%", zIndex: 10, transform: "translateX(-50%)" }}
        >
          <Character stage={4} walking height={82} />
        </motion.div>

        {/* Chapter title */}
        <div className="absolute top-16 left-0 right-0 flex justify-center pointer-events-none">
          <div className="text-center">
            <p className="hud-text text-[8px] text-white/18 mb-2">Chapter IV</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white/35 tracking-tight">The Professional</h2>
          </div>
        </div>

        {/* Experience timeline */}
        <motion.div
          className="absolute inset-x-4 md:inset-x-[10%] bottom-[24%] pointer-events-auto"
          style={{ opacity: timelineOpacity, y: timelineY }}
        >
          <p className="hud-text text-[8px] text-accent/40 mb-4">— Professional Journey</p>
          <div className="relative pl-5">
            {/* Line */}
            <div className="absolute left-1.5 top-1 bottom-0 w-px bg-white/[0.07]" />

            <div className="space-y-6">
              {EXPERIENCE.map((entry) => (
                <div key={entry.id} className="relative flex gap-4">
                  {/* Node */}
                  <div
                    className="absolute -left-[13px] mt-1.5 w-2 h-2 rounded-full bg-accent/40 border border-accent/20"
                    style={{ boxShadow: "0 0 6px 2px rgba(129,140,248,0.1)" }}
                  />
                  {/* Card */}
                  <div className="flex-1 bg-black/45 backdrop-blur-sm border border-white/[0.06] p-4 rounded-sm">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                      <div>
                        <span className="hud-text text-[7px] text-accent/45 border border-accent/15 bg-accent/5 px-1.5 py-0.5 rounded-sm">{entry.type}</span>
                        <p className="text-sm font-semibold text-white/70 mt-1.5">{entry.role}</p>
                        <p className="text-xs text-white/35 mt-0.5">{entry.company}</p>
                      </div>
                      <div className="flex items-center gap-1 text-white/25">
                        <Calendar size={10} />
                        <span className="text-[9px] font-mono">{entry.period}</span>
                      </div>
                    </div>
                    <ul className="space-y-1.5 mb-3">
                      {entry.points.map((p, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-white/35">
                          <span className="text-accent/30 mt-0.5 shrink-0">—</span> {p}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {entry.tags.map((t) => (
                        <span key={t} className="text-[8px] font-mono text-white/25 border border-white/[0.06] px-1.5 py-0.5">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
