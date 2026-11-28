"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { GameScene, CHECKPOINT_Z, WORLD_LENGTH } from "./GameScene";
import { CheckpointPanel } from "./CheckpointPanel";
import { GameHUD } from "./GameHUD";
import { MobileControls } from "./MobileControls";
import { useGameKeys } from "@/hooks/useGameKeys";

interface Props { onClassicView: () => void; }

export function RunnerGame({ onClassicView }: Props) {
  const keysRef      = useGameKeys();
  const charPosRef   = useRef(new THREE.Vector3(0, 0, 0));
  const isPausedRef  = useRef(false);
  const activeRef    = useRef<number | null>(null);

  const [activeCheckpoint, setActiveCheckpoint] = useState<number | null>(null);
  const [checkpointsDone,  setCheckpointsDone]  = useState(() => new Set<number>());
  const [progress,         setProgress]         = useState(0);
  const [hudCheckpoint,    setHudCheckpoint]     = useState(0);

  /* Sync pause state with React state */
  useEffect(() => {
    isPausedRef.current = activeCheckpoint !== null;
  }, [activeCheckpoint]);

  /* Progress ticker — no game loop dependency */
  useEffect(() => {
    const id = setInterval(() => {
      const z = charPosRef.current.z;
      setProgress(Math.min(z / WORLD_LENGTH, 1));
      let cp = 0;
      CHECKPOINT_Z.forEach((cz, i) => { if (z >= cz) cp = i + 1; });
      setHudCheckpoint(cp);
    }, 120);
    return () => clearInterval(id);
  }, []);

  const handleCheckpoint = useCallback((i: number) => {
    activeRef.current = i;
    setActiveCheckpoint(i);
  }, []);

  const handleClose = useCallback(() => {
    const cp = activeRef.current;
    activeRef.current = null;
    setActiveCheckpoint(null);
    if (cp !== null) {
      setCheckpointsDone((prev) => {
        const next = new Set(prev);
        next.add(cp);
        return next;
      });
    }
  }, []);

  return (
    <div style={{ position: "fixed", inset: 0 }}>
      {/* ── 3D Canvas ── */}
      <Canvas
        camera={{ position: [0, 3.5, -8], fov: 55, near: 0.1, far: 350 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        dpr={[1, 1.8]}
        style={{ position: "absolute", inset: 0 }}
      >
        <GameScene
          keysRef={keysRef}
          isPausedRef={isPausedRef}
          onCheckpoint={handleCheckpoint}
          charPosRef={charPosRef}
          checkpointsDone={checkpointsDone}
        />
      </Canvas>

      {/* ── UI overlays ── */}
      <GameHUD
        progress={progress}
        checkpoint={hudCheckpoint}
        onClassicView={onClassicView}
      />
      <MobileControls keysRef={keysRef} />
      <CheckpointPanel checkpoint={activeCheckpoint} onClose={handleClose} />
    </div>
  );
}
