"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Character } from "@/components/journey/Character";
import { GraduationCap, Code2, Brain, Layers, Cpu } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INTERESTS = [
  { icon: Code2, label: "Software Engineering" },
  { icon: Brain, label: "Artificial Intelligence" },
  { icon: Layers, label: "Systems Design" },
  { icon: Cpu, label: "Algorithms & DSA" },
];

export function Chapter2({ onVisible }: { onVisible: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const charLeft = useTransform(scrollYProgress, [0, 1], ["8%", "70%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const shelfY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);

  const educationOpacity = useTransform(scrollYProgress, [0.1, 0.28, 0.72, 0.88], [0, 1, 1, 0]);
  const educationY = useTransform(scrollYProgress, [0.1, 0.28], [20, 0]);

  const interestsOpacity = useTransform(scrollYProgress, [0.35, 0.5, 0.72, 0.88], [0, 1, 1, 0]);
  const interestsY = useTransform(scrollYProgress, [0.35, 0.5], [20, 0]);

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
    <section ref={sectionRef} id="ch2" style={{ height: "300vh" }}>
      <motion.div className="chapter-scene" style={{ opacity: sectionOpacity }}>

        {/* ── Library interior background ── */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ y: bgY, background: "linear-gradient(180deg, #100c08 0%, #1a1208 55%, #221808 100%)" }}
        />

        {/* Warm lamp glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 45% at 50% 90%, rgba(255,195,80,0.09) 0%, transparent 70%)" }}
        />

        {/* Night window — top right */}
        <div aria-hidden="true" className="absolute right-[8%] top-[8%] w-[22%] aspect-[3/4]">
          <div
            className="w-full h-full border border-[#2a2218]"
            style={{ background: "linear-gradient(180deg, #04040d 0%, #080814 100%)" }}
          >
            {/* City lights in window */}
            {[12, 24, 38, 52, 64, 76, 18, 46, 68].map((l, i) => (
              <div
                key={i}
                className="absolute rounded-sm"
                style={{
                  left: `${l}%`, top: `${20 + i * 7}%`,
                  width: i % 3 === 0 ? 5 : 3, height: 3,
                  background: `rgba(${180 + i * 8},${180 + i * 5},${200 + i * 6},0.6)`,
                }}
              />
            ))}
          </div>
          {/* Window frame */}
          <div className="absolute inset-x-0 top-1/2 h-px bg-[#2a2218]" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-[#2a2218]" />
        </div>

        {/* Bookshelf left */}
        <motion.div
          aria-hidden="true"
          className="absolute left-0 top-[8%] bottom-[18%] w-[18%]"
          style={{ y: shelfY }}
        >
          <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #1a1208, #221808)" }}>
            {/* Shelf boards */}
            {[0, 25, 50, 75].map((top) => (
              <div key={top} className="absolute left-0 right-0 h-px bg-[#3a2a1a]" style={{ top: `${top}%` }} />
            ))}
            {/* Books */}
            {[
              ["#8b4513","#6b3410","#4a2308"],
              ["#1a3a6b","#2a4a7b","#1a2a5b"],
              ["#4a1a2a","#5a2a3a","#3a0a1a"],
              ["#1a4a1a","#2a5a2a","#1a3a1a"],
            ].map((row, ri) =>
              row.map((color, ci) => (
                <div
                  key={`${ri}-${ci}`}
                  className="absolute"
                  style={{
                    left: `${ci * 33 + 2}%`, top: `${ri * 25 + 3}%`,
                    width: "28%", height: "18%",
                    backgroundColor: color,
                    borderRight: "1px solid rgba(0,0,0,0.3)",
                  }}
                />
              ))
            )}
          </div>
        </motion.div>

        {/* Bookshelf right */}
        <motion.div
          aria-hidden="true"
          className="absolute right-0 top-[8%] bottom-[18%] w-[14%]"
          style={{ y: shelfY }}
        >
          <div className="absolute inset-0" style={{ background: "linear-gradient(to left, #1a1208, #221808)" }}>
            {[0, 33, 66].map((top) => (
              <div key={top} className="absolute left-0 right-0 h-px bg-[#3a2a1a]" style={{ top: `${top}%` }} />
            ))}
            {[["#7a4a1a","#5a3010"],["#2a1a5a","#4a3a7a"],["#1a3a4a","#2a4a5a"]].map((row, ri) =>
              row.map((color, ci) => (
                <div
                  key={`${ri}-${ci}`}
                  className="absolute"
                  style={{
                    left: `${ci * 50 + 4}%`, top: `${ri * 33 + 4}%`,
                    width: "42%", height: "22%", backgroundColor: color,
                    borderRight: "1px solid rgba(0,0,0,0.3)",
                  }}
                />
              ))
            )}
          </div>
        </motion.div>

        {/* Floor */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0"
          style={{
            height: "18%",
            background: "linear-gradient(to bottom, #2a1e10, #1e1408)",
            borderTop: "1px solid #3a2a18",
          }}
        />

        {/* Desk */}
        <div
          aria-hidden="true"
          className="absolute bottom-[18%] left-[22%] right-[22%] h-3"
          style={{ background: "#3a2a18", boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }}
        />

        {/* Lamp */}
        <div aria-hidden="true" className="absolute" style={{ bottom: "21%", right: "30%", zIndex: 5 }}>
          <div className="w-px h-10 bg-[#5a4a30] ml-3" />
          <div
            className="w-10 h-5"
            style={{
              background: "linear-gradient(135deg, #6a5a35 0%, #5a4a28 100%)",
              clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
            }}
          />
          <div
            className="absolute top-0 left-0 w-10 h-20"
            style={{
              background: "radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255,210,100,0.18) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />
        </div>

        {/* Character */}
        <motion.div
          className="absolute"
          style={{ left: charLeft, bottom: "18%", zIndex: 10, transform: "translateX(-50%)" }}
        >
          <Character stage={2} walking height={72} />
        </motion.div>

        {/* Chapter title */}
        <div className="absolute top-16 left-0 right-0 flex justify-center pointer-events-none">
          <div className="text-center">
            <p className="hud-text text-[8px] text-white/18 mb-2">Chapter II</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white/35 tracking-tight">The Learning</h2>
          </div>
        </div>

        {/* Education card */}
        <motion.div
          className="absolute left-6 md:left-[20%] bottom-[22%] w-72 pointer-events-none"
          style={{ opacity: educationOpacity, y: educationY }}
        >
          <div className="bg-black/55 backdrop-blur-sm border border-white/[0.07] p-5 rounded-sm">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-7 h-7 border border-white/10 rounded-sm flex items-center justify-center shrink-0">
                <GraduationCap size={14} className="text-accent/60" />
              </div>
              <div>
                <p className="hud-text text-[7px] text-accent/50 mb-1">Education</p>
                <p className="text-sm font-semibold text-white/75">B.Tech / B.E. — Computer Science</p>
                <p className="text-xs text-white/40 mt-0.5">Your University Name</p>
                <p className="text-[10px] font-mono text-white/25 mt-1.5">Expected — Month 20XX</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div
          className="absolute right-6 md:right-[8%] bottom-[22%] w-60 pointer-events-none"
          style={{ opacity: interestsOpacity, y: interestsY }}
        >
          <div className="bg-black/55 backdrop-blur-sm border border-white/[0.07] p-4 rounded-sm">
            <p className="hud-text text-[7px] text-accent/50 mb-3">Technical Interests</p>
            <div className="space-y-2">
              {INTERESTS.map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <item.icon size={11} className="text-accent/40 shrink-0" />
                  <span className="text-xs text-white/50">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
