"use client";

import { useEffect } from "react";
import type { GameKeys } from "@/hooks/useGameKeys";
import type React from "react";

interface MobileControlsProps {
  keysRef: React.MutableRefObject<GameKeys>;
}

function ControlBtn({
  children,
  onStart,
  onEnd,
  className = "",
}: {
  children: React.ReactNode;
  onStart: () => void;
  onEnd: () => void;
  className?: string;
}) {
  return (
    <button
      className={`select-none touch-none flex items-center justify-center rounded-sm bg-white/[0.07] active:bg-white/[0.14] border border-white/[0.1] transition-colors ${className}`}
      onPointerDown={(e) => { e.preventDefault(); onStart(); }}
      onPointerUp={(e) => { e.preventDefault(); onEnd(); }}
      onPointerCancel={(e) => { e.preventDefault(); onEnd(); }}
      onPointerLeave={(e) => { e.preventDefault(); onEnd(); }}
    >
      {children}
    </button>
  );
}

export function MobileControls({ keysRef }: MobileControlsProps) {
  useEffect(() => {
    // On unmount, clear all keys
    return () => {
      keysRef.current.left = false;
      keysRef.current.right = false;
      keysRef.current.jump = false;
      keysRef.current.sprint = false;
    };
  }, [keysRef]);

  return (
    <div className="fixed bottom-6 left-0 right-0 z-[90] flex items-end justify-between px-5 pointer-events-none md:hidden">
      {/* Left / Right */}
      <div className="flex gap-2 pointer-events-auto">
        <ControlBtn
          className="w-14 h-14 text-xl text-white/50"
          onStart={() => (keysRef.current.left = true)}
          onEnd={() => (keysRef.current.left = false)}
        >
          ←
        </ControlBtn>
        <ControlBtn
          className="w-14 h-14 text-xl text-white/50"
          onStart={() => (keysRef.current.right = true)}
          onEnd={() => (keysRef.current.right = false)}
        >
          →
        </ControlBtn>
      </div>

      {/* Jump + Sprint */}
      <div className="flex gap-2 pointer-events-auto">
        <ControlBtn
          className="w-14 h-14 runner-hud text-[9px] text-white/40 tracking-[0.1em]"
          onStart={() => (keysRef.current.sprint = true)}
          onEnd={() => (keysRef.current.sprint = false)}
        >
          RUN
        </ControlBtn>
        <ControlBtn
          className="w-16 h-14 runner-hud text-[9px] text-white/50 tracking-[0.1em]"
          onStart={() => (keysRef.current.jump = true)}
          onEnd={() => (keysRef.current.jump = false)}
        >
          JUMP
        </ControlBtn>
      </div>
    </div>
  );
}
