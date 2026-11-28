"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CHAPTERS = [
  { number: "I",   label: "THE BEGINNING",  id: "ch1" },
  { number: "II",  label: "THE LEARNING",   id: "ch2" },
  { number: "III", label: "THE BUILDER",    id: "ch3" },
  { number: "IV",  label: "THE PROFESSIONAL", id: "ch4" },
  { number: "V",   label: "THE NEXT CHAPTER", id: "ch5" },
];

interface GameHUDProps {
  currentChapter: number; // 1-5
  onSkip: () => void;
}

export function GameHUD({ currentChapter, onSkip }: GameHUDProps) {
  const [navOpen, setNavOpen] = useState(false);
  const chapter = CHAPTERS[currentChapter - 1] ?? CHAPTERS[0];

  const scrollToChapter = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-[100] pointer-events-none">
        <div className="flex items-start justify-between px-6 pt-5">
          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="pointer-events-auto"
          >
            <p className="hud-text text-[9px] text-white/30">SB — THE JOURNEY</p>
            <p className="hud-text text-[7px] text-white/15 mt-0.5">A Life in Progress</p>
          </motion.div>

          {/* Chapter nav toggle */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex items-center gap-4 pointer-events-auto"
          >
            {/* Chapter fraction */}
            <span className="hud-text text-[9px] text-white/25">
              {chapter.number} / V
            </span>

            {/* Progress dots */}
            <div className="flex items-center gap-1.5">
              {CHAPTERS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollToChapter(CHAPTERS[i].id)}
                  aria-label={`Go to Chapter ${CHAPTERS[i].number}`}
                  className="transition-all duration-300"
                >
                  <div
                    className={`rounded-full transition-all duration-300 ${
                      i + 1 === currentChapter
                        ? "w-3 h-1.5 bg-white/60"
                        : i + 1 < currentChapter
                        ? "w-1.5 h-1.5 bg-white/30"
                        : "w-1.5 h-1.5 bg-white/12"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Nav menu button */}
            <button
              onClick={() => setNavOpen(!navOpen)}
              aria-label="Chapter navigation"
              className="hud-text text-[8px] text-white/22 hover:text-white/55 transition-colors duration-200 ml-1"
            >
              ☰
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom chapter label */}
      <div className="fixed bottom-5 left-0 right-0 z-[100] pointer-events-none">
        <div className="flex items-end justify-between px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.4 }}
            >
              <p className="hud-text text-[7px] text-white/18">
                Chapter {chapter.number}
              </p>
              <p className="hud-text text-[9px] text-white/35 mt-0.5">
                {chapter.label}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Classic view button */}
          <button
            onClick={onSkip}
            className="pointer-events-auto hud-text text-[8px] text-white/18 hover:text-white/50 transition-colors duration-200"
            aria-label="Skip to conventional portfolio view"
          >
            Classic View ↓
          </button>
        </div>
      </div>

      {/* Chapter navigator overlay */}
      <AnimatePresence>
        {navOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm"
              onClick={() => setNavOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed top-0 right-0 bottom-0 z-[120] w-72 bg-[#060608]/96 border-l border-white/[0.06] flex flex-col p-8"
            >
              <div className="mb-8">
                <p className="hud-text text-[8px] text-white/25 mb-1">Navigate</p>
                <h2 className="text-lg font-bold text-white/80 tracking-tight">SB — The Journey</h2>
              </div>

              <nav className="flex-1 space-y-1">
                {CHAPTERS.map((ch, i) => (
                  <button
                    key={ch.id}
                    onClick={() => scrollToChapter(ch.id)}
                    className={`w-full text-left px-3 py-3 rounded-sm transition-colors duration-200 group ${
                      i + 1 === currentChapter
                        ? "bg-white/[0.06] text-white/80"
                        : "hover:bg-white/[0.04] text-white/35 hover:text-white/65"
                    }`}
                  >
                    <span className="hud-text text-[8px] text-accent/60 mr-2">{ch.number}</span>
                    <span className="hud-text text-[10px]">{ch.label}</span>
                  </button>
                ))}
              </nav>

              <div className="border-t border-white/[0.06] pt-6 space-y-2">
                <button
                  onClick={() => { onSkip(); setNavOpen(false); }}
                  className="w-full text-left px-3 py-2.5 hud-text text-[9px] text-white/25 hover:text-white/55 transition-colors duration-200"
                >
                  ↓ Classic Portfolio View
                </button>
                <button
                  onClick={() => setNavOpen(false)}
                  className="w-full text-left px-3 py-2.5 hud-text text-[9px] text-white/25 hover:text-white/55 transition-colors duration-200"
                >
                  ✕ Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
