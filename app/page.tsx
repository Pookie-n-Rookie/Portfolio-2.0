"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SBCollision } from "@/components/intro/SBCollision";
import { PortfolioLayout } from "@/components/portfolio/PortfolioLayout";

type Phase = "intro" | "portfolio";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro");

  return (
    <main>
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <SBCollision
            key="intro"
            onComplete={() => setPhase("portfolio")}
          />
        )}
      </AnimatePresence>

      {phase === "portfolio" && (
        <PortfolioLayout onReplayIntro={() => setPhase("intro")} />
      )}
    </main>
  );
}
