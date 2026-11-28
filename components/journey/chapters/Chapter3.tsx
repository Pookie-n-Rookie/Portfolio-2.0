"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Character } from "@/components/journey/Character";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string | null;
}

const PROJECTS: Project[] = [
  { id: 1, title: "Project Title", description: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["Python", "React", "PostgreSQL"], githubUrl: "#", demoUrl: "#" },
  { id: 2, title: "Project Title", description: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["Next.js", "TypeScript", "Tailwind"], githubUrl: "#", demoUrl: "#" },
  { id: 3, title: "Project Title", description: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["PyTorch", "FastAPI", "Docker"], githubUrl: "#", demoUrl: null },
  { id: 4, title: "Project Title", description: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["C++", "Algorithms", "DSA"], githubUrl: "#", demoUrl: null },
  { id: 5, title: "Project Title", description: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["Java", "Spring Boot", "MySQL"], githubUrl: "#", demoUrl: "#" },
  { id: 6, title: "Project Title", description: "A short description of what this project does, the problem it solves and the key technical aspects.", tags: ["React", "Node.js", "MongoDB"], githubUrl: "#", demoUrl: "#" },
];

function ProjectArtifact({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="relative text-left border border-white/[0.08] bg-black/50 backdrop-blur-sm overflow-hidden group cursor-pointer"
      style={{ width: "100%" }}
    >
      {/* Image placeholder */}
      <div className="relative w-full aspect-[16/9] bg-[#060810] border-b border-white/[0.06]">
        {/* Corner decorations */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/[0.1] group-hover:border-accent/30 transition-colors" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/[0.1] group-hover:border-accent/30 transition-colors" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/[0.1] group-hover:border-accent/30 transition-colors" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/[0.1] group-hover:border-accent/30 transition-colors" />
        {/* Code line decoration */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity">
          <div className="space-y-1.5 w-2/3">
            {[80, 55, 70, 40, 65].map((w, i) => (
              <div key={i} className="h-px bg-accent rounded" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[9px] font-mono text-white/30">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </div>

      {/* Meta */}
      <div className="p-3.5">
        <div className="flex flex-wrap gap-1 mb-2">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[8px] font-mono text-white/30 border border-white/[0.07] px-1.5 py-0.5">{tag}</span>
          ))}
        </div>
        <p className="text-xs font-semibold text-white/65 leading-snug">{project.title}</p>
      </div>
    </motion.button>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-[#07070e] border border-white/[0.08] overflow-hidden"
      >
        {/* Image placeholder */}
        <div className="relative w-full aspect-video bg-[#040408] border-b border-white/[0.06]">
          <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-white/10" />
          <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-white/10" />
          <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-white/10" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-white/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 border border-dashed border-white/[0.08] mx-auto mb-2 flex items-center justify-center">
                <div className="w-4 h-3 bg-white/[0.04]" />
              </div>
              <p className="text-[8px] font-mono text-white/[0.08] uppercase tracking-widest">screenshot</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span key={tag} className="text-[9px] font-mono text-accent/50 border border-accent/15 px-2 py-0.5">{tag}</span>
            ))}
          </div>
          <h3 className="text-base font-semibold text-white/80 mb-3">{project.title}</h3>
          <p className="text-sm text-white/45 leading-relaxed mb-5">{project.description}</p>
          <div className="flex items-center gap-5 pt-4 border-t border-white/[0.06]">
            <a href={project.githubUrl} className="flex items-center gap-1.5 text-[11px] font-mono text-white/35 hover:text-white/70 transition-colors">
              <GitHubIcon size={12} /> Source
            </a>
            {project.demoUrl && (
              <a href={project.demoUrl} className="flex items-center gap-1.5 text-[11px] font-mono text-accent/50 hover:text-accent transition-colors">
                <ExternalLink size={11} /> Live Demo
              </a>
            )}
          </div>
        </div>

        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-[10px] font-mono text-white/20 hover:text-white/60 transition-colors"
          aria-label="Close"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

export function Chapter3({ onVisible }: { onVisible: () => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const charLeft = useTransform(scrollYProgress, [0, 0.35], ["8%", "52%"]);
  const bgGlow = useTransform(scrollYProgress, [0, 0.5], [0.04, 0.08]);
  const projectsOpacity = useTransform(scrollYProgress, [0.3, 0.48, 0.88, 0.96], [0, 1, 1, 0]);
  const projectsY = useTransform(scrollYProgress, [0.3, 0.48], [24, 0]);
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
    <section ref={sectionRef} id="ch3" style={{ height: "380vh" }}>
      <motion.div className="chapter-scene" style={{ opacity: sectionOpacity }}>

        {/* ── Dark tech environment ── */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, #030308 0%, #05050f 50%, #040408 100%)" }}
        />

        {/* Monitor glow */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 50% at 50% 55%, rgba(80,110,255,0.06) 0%, transparent 65%)", opacity: bgGlow }}
        />

        {/* City view window — full left */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-[6%] bottom-[20%] w-[25%] border-r border-[#1a1a28]"
          style={{ background: "linear-gradient(180deg, #030310 0%, #060618 100%)" }}
        >
          {/* City grid of lights */}
          {Array.from({ length: 24 }, (_, i) => ({
            left: `${(i * 11.3 + 5) % 90}%`,
            top: `${(i * 7.7 + 10) % 80}%`,
            w: i % 4 === 0 ? 6 : i % 3 === 0 ? 4 : 3,
            h: 3,
            color: `rgba(${160 + i * 4},${160 + i * 3},${200 + i * 2},${0.4 + (i % 5) * 0.1})`,
          })).map((light, i) => (
            <div
              key={i}
              className="absolute rounded-sm"
              style={{ left: light.left, top: light.top, width: light.w, height: light.h, backgroundColor: light.color }}
            />
          ))}
          {/* Window reflection line */}
          <div className="absolute right-0 inset-y-0 w-px bg-[#1e1e30]/50" />
        </div>

        {/* Monitors */}
        {[
          { left: "30%", w: "18%", glow: "rgba(80,180,255,0.07)", lineColor: "#4b82d4" },
          { left: "52%", w: "20%", glow: "rgba(100,200,120,0.07)", lineColor: "#5aaa70" },
          { left: "76%", w: "16%", glow: "rgba(180,120,255,0.07)", lineColor: "#a07aee" },
        ].map((mon, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="absolute"
            style={{ left: mon.left, bottom: "26%", width: mon.w, aspectRatio: "16/10" }}
          >
            {/* Screen */}
            <div
              className="w-full h-full border border-[#1a1a28]"
              style={{ background: `radial-gradient(ellipse 80% 60% at 50% 50%, ${mon.glow} 0%, #060614 100%)` }}
            >
              {/* Code lines */}
              {[75, 50, 85, 40, 65, 55, 70].map((w, j) => (
                <div
                  key={j}
                  className="absolute rounded"
                  style={{
                    left: "8%", top: `${10 + j * 12}%`,
                    width: `${w}%`, height: 1.5,
                    backgroundColor: mon.lineColor,
                    opacity: 0.25 + (j % 3) * 0.1,
                  }}
                />
              ))}
            </div>
            {/* Stand */}
            <div className="w-[12%] h-[14%] mx-auto bg-[#111120]" />
            <div className="w-[32%] h-[6%] mx-auto bg-[#0d0d1e]" />
          </div>
        ))}

        {/* Desk surface */}
        <div
          aria-hidden="true"
          className="absolute left-[26%] right-0 bottom-[20%] h-4"
          style={{ background: "linear-gradient(to bottom, #1a1a2a, #0e0e1e)", boxShadow: "0 4px 30px rgba(0,0,0,0.6)" }}
        />

        {/* Floor */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0"
          style={{ height: "20%", background: "linear-gradient(to bottom, #0a0a14, #060608)" }}
        />

        {/* Keyboard */}
        <div
          aria-hidden="true"
          className="absolute rounded-sm"
          style={{
            left: "42%", bottom: "23.5%", width: "16%", height: "2%",
            background: "#0e0e1c", border: "1px solid #1a1a28",
            boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        />

        {/* Character */}
        <motion.div
          className="absolute"
          style={{ left: charLeft, bottom: "20%", zIndex: 10, transform: "translateX(-50%)" }}
        >
          <Character stage={3} walking height={76} />
        </motion.div>

        {/* Chapter title */}
        <div className="absolute top-16 left-0 right-0 flex justify-center pointer-events-none">
          <div className="text-center">
            <p className="hud-text text-[8px] text-white/18 mb-2">Chapter III</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white/35 tracking-tight">The Builder</h2>
          </div>
        </div>

        {/* Projects grid */}
        <motion.div
          className="absolute inset-x-4 md:inset-x-[6%] bottom-[22%] pointer-events-auto"
          style={{ opacity: projectsOpacity, y: projectsY }}
        >
          <p className="hud-text text-[8px] text-accent/40 mb-3">— Built things</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
            {PROJECTS.map((p, i) => (
              <ProjectArtifact
                key={p.id}
                project={p}
                index={i}
                onClick={() => setActiveProject(p)}
              />
            ))}
          </div>
        </motion.div>

        {/* Project modal */}
        <AnimatePresence>
          {activeProject && (
            <ProjectModal
              project={activeProject}
              onClose={() => setActiveProject(null)}
            />
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
