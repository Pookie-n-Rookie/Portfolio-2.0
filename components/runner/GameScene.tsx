"use client";

import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Grid, Stars, Html } from "@react-three/drei";
import * as THREE from "three";
import type { GameKeys } from "@/hooks/useGameKeys";

/* ── Physics constants ── */
const BASE_SPEED    = 15;
const SPRINT_SPEED  = 26;
const LATERAL_SPEED = 8;
const BOUNDS_X      = 4;
const JUMP_VEL      = 10;
const GRAVITY       = 24;

export const CHECKPOINT_Z      = [80, 190, 310, 430, 540, 640] as const;
export const WORLD_LENGTH      = 700;
const CHECKPOINT_LABELS = ["About", "Skills", "Projects", "Experience", "Achievements", "Contact"];

/* ── Deterministic side structures ── */
const STRUCTURES = Array.from({ length: 68 }, (_, i) => ({
  x: (i % 2 === 0 ? -1 : 1) * (11 + (i * 7.3 + 3.1) % 22),
  z: 10 + i * 10.2 + (i % 3) * 2.4,
  h: 5 + (i * 3.7 + 1.2) % 18,
  w: 0.5 + (i * 1.3 + 0.4) % 1.4,
  d: 0.4 + (i * 0.9 + 0.2) % 0.9,
}));

/* ─────────────────── Camera rig ─────────────────── */

function CameraRig({ charPosRef }: { charPosRef: React.MutableRefObject<THREE.Vector3> }) {
  const { camera } = useThree();

  useFrame(() => {
    const cp = charPosRef.current;
    const tx = cp.x * 0.6;
    const ty = cp.y + 3.5;
    const tz = cp.z - 8;

    camera.position.x += (tx - camera.position.x) * 0.08;
    camera.position.y += (ty - camera.position.y) * 0.1;
    camera.position.z += (tz - camera.position.z) * 0.08;

    camera.lookAt(cp.x * 0.55, cp.y + 1.2, cp.z + 5);
  });

  return null;
}

/* ─────────────────── Character ─────────────────── */

interface CharProps {
  keysRef:      React.MutableRefObject<GameKeys>;
  isPausedRef:  React.MutableRefObject<boolean>;
  onCheckpoint: (i: number) => void;
  charPosRef:   React.MutableRefObject<THREE.Vector3>;
}

function Character3D({ keysRef, isPausedRef, onCheckpoint, charPosRef }: CharProps) {
  const groupRef    = useRef<THREE.Group>(null!);
  const bodyGrpRef  = useRef<THREE.Group>(null!);
  const leftLegRef  = useRef<THREE.Group>(null!);
  const rightLegRef = useRef<THREE.Group>(null!);
  const leftArmRef  = useRef<THREE.Group>(null!);
  const rightArmRef = useRef<THREE.Group>(null!);

  const px = useRef(0), py = useRef(0), pz = useRef(0);
  const vy = useRef(0);
  const jumping    = useRef(false);
  const cpDone     = useRef(new Set<number>());

  useFrame(({ clock }, delta) => {
    const keys   = keysRef.current;
    const paused = isPausedRef.current;

    if (!paused) {
      const spd = keys.sprint ? SPRINT_SPEED : BASE_SPEED;
      pz.current += spd * delta;
      if (keys.left)  px.current = Math.max(px.current - LATERAL_SPEED * delta, -BOUNDS_X);
      if (keys.right) px.current = Math.min(px.current + LATERAL_SPEED * delta,  BOUNDS_X);
      if (keys.jump && !jumping.current) {
        jumping.current = true;
        vy.current = JUMP_VEL;
      }
    }

    if (jumping.current) {
      py.current += vy.current * delta;
      vy.current -= GRAVITY * delta;
      if (py.current <= 0) { py.current = 0; vy.current = 0; jumping.current = false; }
    }

    groupRef.current.position.set(px.current, py.current, pz.current);
    charPosRef.current.set(px.current, py.current, pz.current);

    /* Running animation */
    const t = clock.elapsedTime;
    const f = paused ? 0 : 6;
    leftLegRef.current.rotation.x  =  Math.sin(t * f) * 0.55;
    rightLegRef.current.rotation.x = -Math.sin(t * f) * 0.55;
    leftArmRef.current.rotation.x  = -Math.sin(t * f) * 0.40;
    rightArmRef.current.rotation.x =  Math.sin(t * f) * 0.40;
    bodyGrpRef.current.rotation.x  = paused ? 0 : -0.1;
    bodyGrpRef.current.rotation.z  = Math.sin(t * f * 0.5) * 0.022;

    /* Checkpoint detection */
    CHECKPOINT_Z.forEach((z, i) => {
      if (pz.current >= z && !cpDone.current.has(i)) {
        cpDone.current.add(i);
        onCheckpoint(i);
      }
    });
  });

  const bodyM = { color: "#1e2a3a", roughness: 0.3, metalness: 0.45 } as const;
  const legM  = { color: "#161c28", roughness: 0.5, metalness: 0.25 } as const;

  return (
    <group ref={groupRef}>
      <group ref={bodyGrpRef}>
        {/* Head */}
        <mesh position={[0, 1.78, 0]}>
          <sphereGeometry args={[0.21, 20, 20]} />
          <meshStandardMaterial color="#c8a882" roughness={0.9} />
        </mesh>
        {/* Hair */}
        <mesh position={[0, 1.91, -0.03]}>
          <sphereGeometry args={[0.215, 20, 20]} />
          <meshStandardMaterial color="#190f06" roughness={1} />
        </mesh>
        {/* Torso */}
        <mesh position={[0, 1.1, 0]}>
          <capsuleGeometry args={[0.24, 0.65, 4, 12]} />
          <meshStandardMaterial {...bodyM} />
        </mesh>
        {/* Left arm */}
        <group ref={leftArmRef} position={[-0.33, 1.35, 0]}>
          <mesh position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.07, 0.42, 4, 8]} />
            <meshStandardMaterial {...bodyM} />
          </mesh>
        </group>
        {/* Right arm */}
        <group ref={rightArmRef} position={[0.33, 1.35, 0]}>
          <mesh position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.07, 0.42, 4, 8]} />
            <meshStandardMaterial {...bodyM} />
          </mesh>
        </group>
        {/* Accent stripe on chest */}
        <mesh position={[0, 0.95, 0.17]}>
          <boxGeometry args={[0.07, 0.28, 0.015]} />
          <meshStandardMaterial color="#818cf8" emissive="#818cf8" emissiveIntensity={1.4} roughness={0} />
        </mesh>
      </group>
      {/* Left leg */}
      <group ref={leftLegRef} position={[-0.14, 0.65, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.09, 0.52, 4, 8]} />
          <meshStandardMaterial {...legM} />
        </mesh>
      </group>
      {/* Right leg */}
      <group ref={rightLegRef} position={[0.14, 0.65, 0]}>
        <mesh position={[0, -0.28, 0]}>
          <capsuleGeometry args={[0.09, 0.52, 4, 8]} />
          <meshStandardMaterial {...legM} />
        </mesh>
      </group>
    </group>
  );
}

/* ─────────────────── World ─────────────────── */

function WorldEnvironment() {
  const instRef = useRef<THREE.InstancedMesh>(null!);

  useEffect(() => {
    if (!instRef.current) return;
    const dummy = new THREE.Object3D();
    STRUCTURES.forEach((s, i) => {
      dummy.position.set(s.x, s.h / 2 - 0.05, s.z);
      dummy.scale.set(s.w, s.h, s.d);
      dummy.updateMatrix();
      instRef.current.setMatrixAt(i, dummy.matrix);
    });
    instRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      {/* Dark runway floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.055, WORLD_LENGTH / 2]}
      >
        <planeGeometry args={[18, WORLD_LENGTH]} />
        <meshStandardMaterial color="#07090f" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Grid overlay */}
      <Grid
        position={[0, -0.04, WORLD_LENGTH / 2]}
        args={[700, 20]}
        cellSize={3}
        cellThickness={0.35}
        cellColor="#1a2535"
        sectionSize={15}
        sectionThickness={0.75}
        sectionColor="#253550"
        fadeDistance={130}
        fadeStrength={1.8}
      />

      {/* Architectural structures (instanced) */}
      <instancedMesh ref={instRef} args={[undefined, undefined, STRUCTURES.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#0d1522"
          emissive="#1a2535"
          emissiveIntensity={0.18}
          roughness={0.4}
          metalness={0.55}
        />
      </instancedMesh>

      {/* Stars */}
      <Stars radius={300} depth={60} count={4500} factor={4} saturation={0} fade speed={0} />
    </group>
  );
}

/* ─────────────────── Checkpoint gate ─────────────────── */

function CheckpointArch({
  z, index, done,
}: {
  z: number; index: number; done: boolean;
}) {
  const matColor     = done ? "#1e2a3a" : "#b89040";
  const matEmissive  = done ? "#0a0d14" : "#7a5518";
  const matEmissiveI = done ? 0.0       : 0.5;
  const labelColor   = done ? "rgba(255,255,255,0.15)" : "rgba(200,160,64,0.9)";

  const matProps = {
    color: matColor, emissive: matEmissive,
    emissiveIntensity: matEmissiveI, metalness: 0.9, roughness: 0.1,
  } as const;

  return (
    <group position={[0, 0, z]}>
      {/* Left pillar */}
      <mesh position={[-5.5, 2.5, 0]}>
        <boxGeometry args={[0.09, 5, 0.09]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Right pillar */}
      <mesh position={[5.5, 2.5, 0]}>
        <boxGeometry args={[0.09, 5, 0.09]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Lintel */}
      <mesh position={[0, 5.045, 0]}>
        <boxGeometry args={[11, 0.09, 0.09]} />
        <meshStandardMaterial {...matProps} />
      </mesh>
      {/* Corner jewels */}
      {[-5.5, 5.5].map((x) => (
        <mesh key={x} position={[x, 5, 0]}>
          <boxGeometry args={[0.18, 0.18, 0.18]} />
          <meshStandardMaterial
            color={matColor}
            emissive={matEmissive}
            emissiveIntensity={matEmissiveI * 1.6}
            metalness={1} roughness={0}
          />
        </mesh>
      ))}
      {/* Glow */}
      {!done && <pointLight position={[0, 2.5, 0]} intensity={5} color="#c8a040" distance={20} />}

      {/* Label */}
      <Html position={[0, 6.5, 0]} center>
        <div style={{ pointerEvents: "none", textAlign: "center", whiteSpace: "nowrap" }}>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "9px",
            letterSpacing: "0.22em", textTransform: "uppercase",
            color: "rgba(255,255,255,0.3)", margin: 0,
          }}>
            0{index + 1}
          </p>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "11px",
            letterSpacing: "0.18em", textTransform: "uppercase",
            fontWeight: 700, color: labelColor, margin: "2px 0 0",
          }}>
            {CHECKPOINT_LABELS[index]}
          </p>
        </div>
      </Html>
    </group>
  );
}

/* ─────────────────── Exported scene ─────────────────── */

export interface GameSceneProps {
  keysRef:         React.MutableRefObject<GameKeys>;
  isPausedRef:     React.MutableRefObject<boolean>;
  onCheckpoint:    (i: number) => void;
  charPosRef:      React.MutableRefObject<THREE.Vector3>;
  checkpointsDone: Set<number>;
}

export function GameScene({
  keysRef, isPausedRef, onCheckpoint, charPosRef, checkpointsDone,
}: GameSceneProps) {
  return (
    <>
      <color attach="background" args={["#060a14"]} />
      <fog attach="fog" args={["#060a14", 30, 185]} />

      <ambientLight intensity={0.14} color="#8090d0" />
      <directionalLight position={[8, 25, 20]}  intensity={0.9} color="#b0c0ff" />
      <directionalLight position={[-6, 4, -20]} intensity={0.3} color="#4060a0" />
      <pointLight       position={[0, 10, 0]}   intensity={0.5} color="#c0d0ff" distance={55} />

      <CameraRig charPosRef={charPosRef} />
      <WorldEnvironment />

      {CHECKPOINT_Z.map((z, i) => (
        <CheckpointArch
          key={i}
          z={z}
          index={i}
          done={checkpointsDone.has(i)}
        />
      ))}

      <Character3D
        keysRef={keysRef}
        isPausedRef={isPausedRef}
        onCheckpoint={onCheckpoint}
        charPosRef={charPosRef}
      />
    </>
  );
}
