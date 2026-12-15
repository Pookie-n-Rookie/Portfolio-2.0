"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Smooth scrolling. The hero intro marks <html data-intro="playing"> while it runs;
 * scrolling stays locked until it dispatches "intro-done".
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
    });

    if (document.documentElement.dataset.intro === "playing") lenis.stop();
    const onDone = () => lenis.start();
    window.addEventListener("intro-done", onDone);

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("intro-done", onDone);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
