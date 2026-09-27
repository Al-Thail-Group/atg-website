"use client";
// React Compiler's memoization assumptions don't hold for react-three-fiber:
// useFrame callbacks intentionally mutate Object3D state (camera, meshes) every
// frame instead of re-rendering, which is the library's documented pattern.
"use no memo";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { OrbitRing } from "./OrbitRing";
import { CIRCULAR_ECONOMY_STAGES } from "@/lib/home";

const STEP_ICONS = [
  "/icons/circular-economy/collect.png",
  "/icons/circular-economy/sort.png",
  "/icons/circular-economy/process.png",
  "/icons/circular-economy/manufacture.png",
  "/icons/circular-economy/refine.png",
  "/icons/circular-economy/supply.png",
];

// Per-orbit geometry: distinct inclination/tilt/radius/speed so the 6 orbits
// read as a true tilted-electron-shell diagram, not a flat ring.
const ORBIT_CONFIG = [
  { inclinationDeg: 18, tiltDeg: 6, radiusX: 3.1, radiusZ: 2.4, speed: 0.22 },
  { inclinationDeg: -28, tiltDeg: -10, radiusX: 3.3, radiusZ: 2.7, speed: 0.17 },
  { inclinationDeg: 34, tiltDeg: 14, radiusX: 3.5, radiusZ: 2.5, speed: 0.26 },
  { inclinationDeg: -18, tiltDeg: -22, radiusX: 3.2, radiusZ: 2.8, speed: 0.19 },
  { inclinationDeg: 26, tiltDeg: -6, radiusX: 3.6, radiusZ: 2.6, speed: 0.24 },
  { inclinationDeg: -32, tiltDeg: 18, radiusX: 3.4, radiusZ: 2.3, speed: 0.15 },
];

function useGlowTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, "rgba(87,166,60,0.55)");
    gradient.addColorStop(1, "rgba(87,166,60,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
  }, []);
}

function Nucleus({ reducedMotion }: { reducedMotion: boolean }) {
  const texture = useTexture("/icons/circular-economy/recycle-center.png");
  const glow = useGlowTexture();
  const glowMesh = useRef<THREE.Mesh>(null);
  const clock = useRef(0);

  useFrame((_, delta) => {
    if (!glowMesh.current) return;
    if (reducedMotion) {
      glowMesh.current.scale.setScalar(1.5);
      const mat = glowMesh.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.5;
      return;
    }
    clock.current += delta;
    const pulse = 1.4 + Math.sin(clock.current * 1.6) * 0.15;
    glowMesh.current.scale.setScalar(pulse);
    const mat = glowMesh.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.4 + Math.sin(clock.current * 1.6) * 0.1;
  });

  return (
    <Billboard>
      {glow && (
        <mesh ref={glowMesh} position={[0, 0, -0.01]}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={glow}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      )}
      <mesh scale={1.4}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
    </Billboard>
  );
}

function CameraRig({
  progressRef,
  enabled,
}: {
  progressRef: React.MutableRefObject<number>;
  enabled: boolean;
}) {
  const { camera } = useThree();

  // r3f's per-frame camera mutation is the library's documented pattern;
  // re-rendering instead would defeat the point of a useFrame loop.
  /* eslint-disable react-hooks/immutability */
  useFrame((_, delta) => {
    if (!enabled) {
      camera.position.set(0, 2.2, 9);
      camera.lookAt(0, 0, 0);
      return;
    }
    const p = progressRef.current;
    const theta = p * Math.PI * 1.2;
    const radius = THREE.MathUtils.lerp(9, 7, p);
    const targetX = Math.sin(theta) * radius;
    const targetZ = Math.cos(theta) * radius;
    const targetY = 2.2 - p * 0.8;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 3, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 3, delta);
    camera.lookAt(0, 0, 0);
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}

export type CircularEconomySceneProps = {
  progressRef: React.MutableRefObject<number>;
  activeIndex: number;
  isMobile: boolean;
  reducedMotion: boolean;
};

export default function CircularEconomyScene({
  progressRef,
  activeIndex,
  isMobile,
  reducedMotion,
}: CircularEconomySceneProps) {
  const segments = isMobile ? 32 : 64;
  const dpr = isMobile ? 1 : 1.5;

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 2.2, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <Suspense fallback={null}>
        <Nucleus reducedMotion={reducedMotion} />
        {CIRCULAR_ECONOMY_STAGES.map((stage, i) => {
          const cfg = ORBIT_CONFIG[i];
          return (
            <OrbitRing
              key={stage.id}
              radiusX={cfg.radiusX}
              radiusZ={cfg.radiusZ}
              inclinationRad={THREE.MathUtils.degToRad(cfg.inclinationDeg)}
              tiltZRad={THREE.MathUtils.degToRad(cfg.tiltDeg)}
              speed={cfg.speed}
              phase={(i / CIRCULAR_ECONOMY_STAGES.length) * Math.PI * 2}
              segments={segments}
              icon={STEP_ICONS[i]}
              active={activeIndex === i}
              reducedMotion={reducedMotion}
            />
          );
        })}
      </Suspense>
      <CameraRig progressRef={progressRef} enabled={!isMobile && !reducedMotion} />
    </Canvas>
  );
}
