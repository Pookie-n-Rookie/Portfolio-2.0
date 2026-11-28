"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Character } from "@/components/journey/Character";
import { Mail, FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HORIZON_LIGHTS = Array.from({ length: 32 }, (_, i) => ({
  left: `${(i * 9.1 + 2.3) % 98}%`,
  opacity: 0.15 + (i % 5) * 0.07,
  size: i % 4 === 0 ? 2.5 : 1.5,
  color: i % 3 === 0 ? "#c0d8ff" : i % 2 === 0 ? "#ffd090" : "#a0c0f0",
}));

const ROAD_DASHES = Array.from({ length: 8 }, (_, i) => i);

export function Chapter5({ onVisible }: { onVisible: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const charLeft = useTransform(scrollYProgress, [0, 0.6], ["12%", "52%"]);
  const charScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.55]);
  const charOpacity = useTransform(scrollYProgress, [0.5, 0.65], [1, 0]);

  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  const closingOpacity = useTransform(scrollYProgress, [0.1, 0.28, 0.65, 0.78], [0, 1, 1, 0]);
  const closingY = useTransform(scrollYProgress, [0.1, 0.28], [20, 0]);

  const contactOpacity = useTransform(scrollYProgress, [0.65, 0.8], [0, 1]);
  const contactY = useTransform(scrollYProgress, [0.65, 0.8], [24, 0]);

  const sectionOpacity = useTransform(scrollYProgress, [0.95, 1], [1, 0]);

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
    <section ref={sectionRef} id="ch5" style={{ height: "360vh" }}>
      <motion.div className="chapter-scene" style={{ opacity: sectionOpacity }}>

        {/* ── Pre-dawn horizon sky ── */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            y: skyY,
            background: "linear-gradient(180deg, #020208 0%, #06040e 15%, #0d0820 32%, #18103a 50%, #2a1848 65%, #3a2255 75%, #1e1428 85%, #0a0810 100%)",
          }}
        />

        {/* Horizon glow — the approaching dawn */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            bottom: "28%",
            height: "22%",
            background: "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(80,60,180,0.18) 0%, rgba(140,80,200,0.08) 40%, transparent 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 pointer-events-none"
          style={{
            bottom: "28%",
            height: "10%",
            background: "linear-gradient(to top, rgba(100,70,220,0.12), transparent)",
          }}
        />

        {/* Stars */}
        <motion.div aria-hidden="true" className="absolute inset-0" style={{ y: skyY }}>
          {HORIZON_LIGHTS.map((star, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                left: star.left,
                top: `${(i * 6.1 + 1.5) % 48}%`,
                width: star.size,
                height: star.size,
                backgroundColor: star.color,
                opacity: star.opacity,
              }}
            />
          ))}
        </motion.div>

        {/* Distant city silhouette on the horizon */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0"
          style={{ bottom: "30%", height: "16%" }}
        >
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full">
            {/* Far city skyline */}
            <rect x="60"  y="40" width="12" height="80" fill="#09090f" />
            <rect x="80"  y="20" width="18" height="100" fill="#07070e" />
            <rect x="110" y="50" width="10" height="70" fill="#09090f" />
            <rect x="130" y="30" width="22" height="90" fill="#07070e" />
            <rect x="165" y="55" width="14" height="65" fill="#09090f" />
            <rect x="195" y="25" width="20" height="95" fill="#08080e" />
            <rect x="230" y="45" width="16" height="75" fill="#07070e" />
            <rect x="265" y="35" width="24" height="85" fill="#09090f" />
            <rect x="310" y="60" width="12" height="60" fill="#07070e" />
            <rect x="340" y="20" width="28" height="100" fill="#08080e" />
            <rect x="385" y="40" width="18" height="80" fill="#09090f" />
            <rect x="420" y="50" width="14" height="70" fill="#07070e" />
            <rect x="450" y="28" width="22" height="92" fill="#08080e" />
            <rect x="490" y="55" width="16" height="65" fill="#09090f" />
            <rect x="525" y="35" width="20" height="85" fill="#07070e" />
            <rect x="560" y="15" width="30" height="105" fill="#08080e" />
            <rect x="610" y="45" width="14" height="75" fill="#09090f" />
            <rect x="640" y="30" width="24" height="90" fill="#07070e" />
            <rect x="680" y="52" width="16" height="68" fill="#08080e" />
            <rect x="710" y="22" width="26" height="98" fill="#09090f" />
            <rect x="755" y="42" width="18" height="78" fill="#07070e" />
            <rect x="790" y="58" width="12" height="62" fill="#08080e" />
            <rect x="820" y="32" width="22" height="88" fill="#09090f" />
            <rect x="860" y="48" width="16" height="72" fill="#07070e" />
            <rect x="895" y="18" width="28" height="102" fill="#08080e" />
            <rect x="940" y="38" width="20" height="82" fill="#09090f" />
            <rect x="975" y="54" width="14" height="66" fill="#07070e" />
            <rect x="1005" y="28" width="24" height="92" fill="#08080e" />
            <rect x="1048" y="44" width="18" height="76" fill="#09090f" />
            <rect x="1082" y="22" width="26" height="98" fill="#07070e" />
            <rect x="1125" y="50" width="14" height="70" fill="#08080e" />
            <rect x="1155" y="34" width="22" height="86" fill="#09090f" />
            <rect x="1192" y="46" width="16" height="74" fill="#07070e" />
            <rect x="1225" y="20" width="28" height="100" fill="#08080e" />
            <rect x="1270" y="40" width="20" height="80" fill="#09090f" />
            <rect x="1308" y="56" width="14" height="64" fill="#07070e" />
            <rect x="1338" y="30" width="22" height="90" fill="#08080e" />
            <rect x="1378" y="44" width="18" height="76" fill="#09090f" />
            {/* Tiny lit windows */}
            {Array.from({ length: 30 }, (_, i) => ({
              x: 65 + (i * 46.3) % 1340,
              y: 22 + (i * 11.7) % 85,
              color: i % 5 === 0 ? "#b0c8ff" : i % 3 === 0 ? "#ffd080" : "#a0b8e0",
            })).map((w, i) => (
              <rect key={i} x={w.x} y={w.y} width={3} height={2.5} fill={w.color} opacity={0.3 + (i % 4) * 0.08} />
            ))}
          </svg>
        </div>

        {/* Open road — perspective lines converging to horizon */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 bottom-0"
          style={{ height: "31%" }}
        >
          <svg viewBox="0 0 1440 300" preserveAspectRatio="none" className="w-full h-full">
            {/* Road surface */}
            <path d="M0,300 L540,0 L900,0 L1440,300Z" fill="#0a0a12" />
            {/* Road edges */}
            <path d="M0,300 L540,0" stroke="#1a1a28" strokeWidth="1.5" />
            <path d="M1440,300 L900,0" stroke="#1a1a28" strokeWidth="1.5" />
            {/* Center dashes */}
            {ROAD_DASHES.map((i) => {
              const t = i / 8;
              const x1 = 540 + t * 180;
              const y1 = t * 300;
              const x2 = 540 + (t + 0.06) * 180;
              const y2 = (t + 0.06) * 300;
              return (
                <line
                  key={i}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#2a2a3e"
                  strokeWidth={1 + t * 2}
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        </div>

        {/* Horizon line glow */}
        <div
          className="absolute left-0 right-0 h-px"
          style={{ bottom: "30%", background: "linear-gradient(to right, transparent, rgba(100,80,200,0.2) 20%, rgba(140,100,220,0.35) 50%, rgba(100,80,200,0.2) 80%, transparent)" }}
        />

        {/* Character walking toward horizon */}
        <motion.div
          className="absolute"
          style={{
            left: charLeft,
            bottom: "30%",
            zIndex: 10,
            transform: "translateX(-50%)",
            transformOrigin: "bottom center",
            scale: charScale,
            opacity: charOpacity,
          }}
        >
          <Character stage={4} walking height={82} />
        </motion.div>

        {/* Chapter title */}
        <div className="absolute top-16 left-0 right-0 flex justify-center pointer-events-none">
          <div className="text-center">
            <p className="hud-text text-[8px] text-white/18 mb-2">Chapter V</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white/35 tracking-tight">The Next Chapter</h2>
          </div>
        </div>

        {/* Closing statement */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 bottom-[34%] w-full max-w-md px-6 pointer-events-none"
          style={{ opacity: closingOpacity, y: closingY }}
        >
          <div className="text-center">
            <p className="hud-text text-[8px] text-accent/35 mb-4 tracking-widest">— End of Record —</p>
            <p className="text-lg md:text-xl font-bold text-white/55 tracking-tight leading-snug mb-3">
              The journey is still<br />in progress.
            </p>
            <p className="text-xs text-white/28 leading-relaxed">
              Every line of code, every late night, every solved problem<br />
              is another step toward the horizon.
            </p>
          </div>
        </motion.div>

        {/* Contact section */}
        <motion.div
          className="absolute inset-x-4 md:inset-x-[12%] bottom-[32%] pointer-events-auto"
          style={{ opacity: contactOpacity, y: contactY }}
        >
          <p className="hud-text text-[8px] text-accent/40 mb-5 text-center">— Let's Build Something</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-xl mx-auto">
            {/* Email CTA */}
            <a
              href="mailto:your@email.com"
              className="group flex items-center gap-3 bg-black/50 backdrop-blur-sm border border-white/[0.07] hover:border-accent/20 p-4 rounded-sm transition-colors duration-300"
            >
              <div className="w-8 h-8 border border-white/[0.08] group-hover:border-accent/20 rounded-sm flex items-center justify-center shrink-0 transition-colors duration-300">
                <Mail size={14} className="text-accent/40 group-hover:text-accent/70 transition-colors duration-300" />
              </div>
              <div>
                <p className="text-[9px] font-mono text-white/25 mb-0.5">Email</p>
                <p className="text-xs text-white/55 group-hover:text-white/80 transition-colors duration-300">your@email.com</p>
              </div>
            </a>

            {/* Resume */}
            <a
              href="#"
              className="group flex items-center gap-3 bg-black/50 backdrop-blur-sm border border-white/[0.07] hover:border-accent/20 p-4 rounded-sm transition-colors duration-300"
            >
              <div className="w-8 h-8 border border-white/[0.08] group-hover:border-accent/20 rounded-sm flex items-center justify-center shrink-0 transition-colors duration-300">
                <FileText size={14} className="text-accent/40 group-hover:text-accent/70 transition-colors duration-300" />
              </div>
              <div>
                <p className="text-[9px] font-mono text-white/25 mb-0.5">Resume</p>
                <p className="text-xs text-white/55 group-hover:text-white/80 transition-colors duration-300">View / Download</p>
              </div>
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-6 mt-5">
            <a
              href="#"
              className="flex items-center gap-2 text-white/25 hover:text-white/65 transition-colors duration-200"
            >
              <GitHubIcon size={14} />
              <span className="text-[10px] font-mono">GitHub</span>
            </a>
            <div className="w-px h-3 bg-white/[0.08]" />
            <a
              href="#"
              className="flex items-center gap-2 text-white/25 hover:text-white/65 transition-colors duration-200"
            >
              <LinkedInIcon size={14} />
              <span className="text-[10px] font-mono">LinkedIn</span>
            </a>
          </div>

          {/* Footer line */}
          <p className="text-center hud-text text-[7px] text-white/12 mt-8">
            SB — THE JOURNEY · {new Date().getFullYear()} · A Life in Progress
          </p>
        </motion.div>

      </motion.div>
    </section>
  );
}
