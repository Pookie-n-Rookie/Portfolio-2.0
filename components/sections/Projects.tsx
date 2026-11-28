"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/icons";

const DISPLAY = `'Manrope', var(--font-manrope, sans-serif)`;
const BODY    = `'Space Grotesk', var(--font-space, sans-serif)`;
const MONO    = `var(--font-mono, 'Courier New', monospace)`;
const EASE    = [0.22, 0.6, 0.36, 1] as [number, number, number, number];

function MatReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <motion.div
        initial={{ y: "105%" }}
        animate={inView ? { y: 0 } : { y: "105%" }}
        transition={{ duration: 0.8, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function FadeUp({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-6% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.65, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string | null;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "BUYCEPS",
    category: "Agentic AI · Recommendation Systems",
    description: "Multi-agent visual product recommendation system combining conversational interaction, voice-query transcription and retrieval-based recommendations. Improved search speed by 35%.",
    tags: ["Next.js", "Python", "CrewAI", "FastAPI", "FAISS", "Whisper", "LLaMA 4"],
    githubUrl: "#",
    demoUrl: null,
  },
  {
    id: 2,
    title: "AuraSync",
    category: "AI · Full-Stack · Event-Driven",
    description: "Gamified agentic AI interview practice platform with live biometric-aware coaching, real-time WebSocket communication, and AI-generated performance reports. Reduced messaging latency by 45%.",
    tags: ["React", "Node.js", "MongoDB", "Google Gemini", "ElevenLabs", "Stability AI"],
    githubUrl: "https://github.com/Pookie-n-Rookie/hacktropica-Stackedup",
    demoUrl: null,
  },
  {
    id: 3,
    title: "NeuronArchive",
    category: "AI · RAG · Knowledge Management",
    description: "Streamlit-powered knowledge archive combining FAISS vector search with HuggingFace embeddings and LangChain for semantic retrieval across document collections. Deployed and live.",
    tags: ["Python", "FAISS", "LangChain", "HuggingFace", "Streamlit", "GenAI"],
    githubUrl: "https://github.com/Pookie-n-Rookie/NeuronArchive",
    demoUrl: "https://neuron-archive.streamlit.app/",
  },
  {
    id: 4,
    title: "Chaotic Compass",
    category: "Agentic AI · LLM Orchestration · Travel",
    description: "AI travel planning agent built with LangChain and LangGraph state graphs, powered by Groq inference. Handles complex multi-step itinerary generation through agentic workflows.",
    tags: ["Python", "LangChain", "LangGraph", "Groq", "State Graph", "GenAI"],
    githubUrl: "https://github.com/Pookie-n-Rookie/Chaotic-Compass",
    demoUrl: "https://huggingface.co/spaces/PookienRookie/Travel_agent_Advanced",
  },
  {
    id: 5,
    title: "AT-YOUR-SERVICE",
    category: "LLMOps · DevOps · Agentic AI",
    description: "Full LLMOps pipeline integrating LangChain and LangGraph agents with production-grade DevOps — Dockerized deployment, Jenkins CI/CD automation, and SonarQube code quality gates.",
    tags: ["Python", "LangChain", "LangGraph", "Docker", "Jenkins", "SonarQube"],
    githubUrl: "https://github.com/Pookie-n-Rookie/AT-YOUR-SERVICE",
    demoUrl: null,
  },
  {
    id: 6,
    title: "Crawlr",
    category: "Agentic RAG · Web Intelligence",
    description: "Multi-agent web scraper combining deep crawling with LLM-powered document suggestion. Uses CrewAI for agent orchestration, Tavily for search, and Trafilatura for content extraction.",
    tags: ["Python", "CrewAI", "LangChain", "Tavily", "Trafilatura", "Agentic RAG"],
    githubUrl: "https://github.com/Pookie-n-Rookie/Crawlr",
    demoUrl: null,
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <FadeUp delay={index * 0.07}>
      <article
        style={{
          display: "flex", flexDirection: "column",
          border: "1px solid rgba(255,255,255,0.07)",
          background: "#0A0A0A",
          height: "100%",
          transition: "border-color 0.25s, background 0.25s",
          cursor: "default",
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "rgba(200,16,46,0.3)";
          el.style.background = "#111111";
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "rgba(255,255,255,0.07)";
          el.style.background = "#0A0A0A";
        }}
      >
        {/* Top bar */}
        <div style={{
          padding: "16px 20px 14px",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <span style={{
            fontFamily: MONO, fontSize: 9, letterSpacing: "0.18em",
            color: "rgba(200,16,46,0.5)",
          }}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <div style={{ display: "flex", gap: 5 }}>
            {[0.08, 0.05, 0.03].map((o, k) => (
              <div key={k} style={{ width: 5, height: 5, borderRadius: "50%", background: `rgba(255,255,255,${o})` }} />
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: "20px", display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{
            fontFamily: MONO, fontSize: 8, letterSpacing: "0.14em",
            textTransform: "uppercase", color: "rgba(200,16,46,0.5)",
            marginBottom: 10,
          }}>
            {project.category}
          </div>

          <h3 style={{
            fontFamily: DISPLAY, fontWeight: 800,
            fontSize: "clamp(1.1rem,1.6vw,1.4rem)",
            letterSpacing: "-0.02em",
            color: "#EDEDED", margin: "0 0 10px", lineHeight: 1.2,
          }}>
            {project.title}
          </h3>

          <p style={{
            fontFamily: BODY, fontSize: "clamp(12px,0.9vw,13px)",
            color: "rgba(237,237,237,0.3)", lineHeight: 1.75,
            flex: 1, margin: "0 0 16px",
          }}>
            {project.description}
          </p>

          {/* Tags */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 16 }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                fontFamily: MONO, fontSize: 8, letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(237,237,237,0.2)",
                border: "1px solid rgba(255,255,255,0.06)",
                padding: "2px 8px",
              }}>
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div style={{
            display: "flex", alignItems: "center", gap: 20,
            paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.05)",
          }}>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex", alignItems: "center", gap: 6,
                fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "rgba(237,237,237,0.25)", textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#EDEDED"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(237,237,237,0.25)"; }}
            >
              <GitHubIcon size={11} />
              Source
            </a>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontFamily: MONO, fontSize: 9, letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(200,16,46,0.65)", textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#C8102E"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(200,16,46,0.65)"; }}
              >
                <ExternalLink size={11} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </FadeUp>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      style={{
        background: "#0A0A0A",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,4vw,4rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>

        {/* Section label */}
        <FadeUp>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.28em", color: "rgba(200,16,46,0.6)" }}>02</span>
            <div style={{ height: 1, width: 36, background: "rgba(200,16,46,0.25)" }} />
          </div>
        </FadeUp>

        {/* Heading */}
        <div style={{ marginBottom: "clamp(2.5rem,5vw,4rem)" }}>
          <MatReveal>
            <h2 style={{
              fontFamily: DISPLAY, fontWeight: 800,
              fontSize: "clamp(2.8rem,7vw,7rem)",
              lineHeight: 0.95, letterSpacing: "-0.03em",
              color: "#EDEDED", margin: 0,
            }}>
              PROJECTS
            </h2>
          </MatReveal>
          <FadeUp delay={0.1}>
            <p style={{
              fontFamily: BODY, fontSize: "clamp(12px,1vw,14px)",
              color: "rgba(237,237,237,0.3)", margin: "16px 0 0",
              maxWidth: 420, lineHeight: 1.75,
            }}>
              A selection of things I&apos;ve built. Each represents a problem worth solving.
            </p>
          </FadeUp>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 1,
          }}
          className="proj-grid"
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { .proj-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 639px)  { .proj-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
