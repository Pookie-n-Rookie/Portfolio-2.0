"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BootScreen } from "@/components/intro/BootScreen";
import { Navbar } from "@/components/layout/Navbar";
import { Title } from "@/components/sections/Title";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Connect } from "@/components/sections/Connect";

type Phase = "boot" | "portfolio";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("boot");

  return (
    <>
      <AnimatePresence mode="wait">
        {phase === "boot" && (
          <BootScreen key="boot" onComplete={() => setPhase("portfolio")} />
        )}
      </AnimatePresence>

      {phase === "portfolio" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 0.6, 0.36, 1] }}
        >
          <Navbar />
          <main>
            <Title />
            <About />
            <Projects />
            <Connect />
          </main>
        </motion.div>
      )}
    </>
  );
}
