"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CHECKPOINT_NAMES = ["About", "Skills", "Projects", "Experience", "Achievements", "Contact"];

interface GameHUDProps {
  progress: number;       // 0–1 (how far along the world)
  checkpoint: number;     // 0–6 (0 = not at any yet)
  onClassicView: () => void;
}

export function GameHUD({ progress, checkpoint, onClassicView }: GameHUDProps) {
  const [controlsVisible, setControlsVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setControlsVisible(false), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-[90] pointer-events-none">
        <div className="flex items-start justify-between px-6 pt-5">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <p className="runner-hud text-[9px] text-white/30 tracking-[0.2em] uppercase">SB — Run Your Story</p>
            <p className="runner-hud text-[7px] text-white/14 mt-0.5 tracking-[0.15em] uppercase">An Interactive Portfolio</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col items-end gap-1.5"
          >
            {/* Checkpoint dots */}
            <div className="flex items-center gap-1.5">
              {CHECKPOINT_NAMES.map((name, i) => (
                <div
                  key={i}
                  className="transition-all duration-500"
                  title={name}
                >
                  <div
                    className={`rounded-full transition-all duration-500 ${
                      i < checkpoint
                        ? "w-1.5 h-1.5 bg-accent/60"
                        : i === checkpoint
                        ? "w-3 h-1.5 bg-white/70"
                        : "w-1.5 h-1.5 bg-white/15"
                    }`}
                  />
                </div>
              ))}
            </div>
            <p className="runner-hud text-[7px] text-white/20 tracking-[0.15em] uppercase">
              {checkpoint > 0 ? CHECKPOINT_NAMES[checkpoint - 1] : "Start"}
            </p>
          </motion.div>
        </div>

        {/* Progress bar */}
        <div className="mx-6 mt-3 h-px bg-white/[0.05]">
          <motion.div
            className="h-full bg-accent/40"
            style={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Controls hint */}
      <AnimatePresence>
        {controlsVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 1.2 } }}
            exit={{ opacity: 0, y: 5, transition: { duration: 0.6 } }}
            className="fixed bottom-14 left-1/2 -translate-x-1/2 z-[90] pointer-events-none"
          >
            <div className="flex items-center gap-5 bg-black/50 backdrop-blur-md border border-white/[0.07] px-5 py-3">
              <Hint label="A / ←" action="Left" />
              <Hint label="D / →" action="Right" />
              <Hint label="SPACE" action="Jump" />
              <Hint label="SHIFT" action="Sprint" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Classic view */}
      <div className="fixed bottom-5 right-6 z-[90]">
        <button
          onClick={onClassicView}
          className="pointer-events-auto runner-hud text-[8px] text-white/18 hover:text-white/55 transition-colors duration-200 tracking-[0.15em] uppercase"
        >
          Classic View ↓
        </button>
      </div>
    </>
  );
}

function Hint({ label, action }: { label: string; action: string }) {
  return (
    <div className="text-center">
      <p className="runner-hud text-[8px] text-white/50 tracking-[0.1em]">{label}</p>
      <p className="runner-hud text-[7px] text-white/22 mt-0.5 tracking-[0.1em] uppercase">{action}</p>
    </div>
  );
}
