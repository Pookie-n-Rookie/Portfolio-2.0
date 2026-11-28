"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SBIntro } from "@/components/intro/SBIntro";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { WhatImExploring } from "@/components/sections/WhatImExploring";
import { Leadership } from "@/components/sections/Leadership";
import { Contact } from "@/components/sections/Contact";

type Phase = "intro" | "portfolio";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");

  return (
    <>
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <SBIntro key="intro" onComplete={() => setPhase("portfolio")} />
        )}
      </AnimatePresence>

      {phase === "portfolio" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 0.6, 0.36, 1] }}
        >
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Achievements />
            <WhatImExploring />
            <Leadership />
            <Contact />
          </main>
        </motion.div>
      )}
    </>
  );
}
