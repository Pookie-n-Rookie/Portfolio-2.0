"use client";

import { useState, useEffect, useLayoutEffect } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
import { IntroPage } from "@/components/preloader/IntroPage";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWorks } from "@/components/sections/SelectedWorks";
import { ProcessCard } from "@/components/sections/ProcessCard";
import { Arsenal } from "@/components/sections/Arsenal";
import { Contact } from "@/components/sections/Contact";
import { LenisProvider } from "@/components/providers/LenisProvider";

export default function Home() {
  const [showPreloader, setShowPreloader] = useState(true);

  useIsomorphicLayoutEffect(() => {
    if (sessionStorage.getItem("sb-intro-seen")) {
      setShowPreloader(false);
    }
  }, []);

  const handleComplete = () => {
    sessionStorage.setItem("sb-intro-seen", "1");
    setShowPreloader(false);
  };

  return (
    <>
      {showPreloader && <IntroPage onComplete={handleComplete} />}
      <LenisProvider>
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <SelectedWorks />
          <ProcessCard />
          <Arsenal />
          <Contact />
        </main>
      </LenisProvider>
    </>
  );
}
