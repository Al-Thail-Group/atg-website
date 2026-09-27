"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, Line, useTexture } from "@react-three/drei";
import * as THREE from "three";

const GREEN_LINE = new THREE.Color("#cfe0c4");
const GREEN_BRIGHT = new THREE.Color("#57a63c");

function ellipsePoints(radiusX: number, radiusZ: number, segments: number) {
  const points: [number, number, number][] = [];
  for (let i = 0; i <= segments; i++) {
    const t = (i / segments) * Math.PI * 2;
    points.push([Math.cos(t) * radiusX, 0, Math.sin(t) * radiusZ]);
  }
  return points;
}

type DreiLineInstance = { material: THREE.Material & { opacity: number; color: THREE.Color } };

export type OrbitRingProps = {
  radiusX: number;
  radiusZ: number;
  inclinationRad: number;
  tiltZRad: number;
  speed: number;
  phase: number;
  segments: number;
  icon: string;
  active: boolean;
  reducedMotion: boolean;
};

export function OrbitRing({
  radiusX,
  radiusZ,
  inclinationRad,
  tiltZRad,
  speed,
  phase,
  segments,
  icon,
  active,
  reducedMotion,
}: OrbitRingProps) {
  const orbitGroup = useRef<THREE.Group>(null);
  const lineRef = useRef<DreiLineInstance | null>(null);
  const electronMesh = useRef<THREE.Mesh>(null);
  const scaleState = useRef(0.85);
  const opacityState = useRef(0.35);
  const initialised = useRef(false);

  const points = useMemo(
    () => ellipsePoints(radiusX, radiusZ, segments),
    [radiusX, radiusZ, segments]
  );
  const texture = useTexture(icon);

  useFrame((_, delta) => {
    const group = orbitGroup.current;
    if (group) {
      if (!reducedMotion) {
        group.rotation.y += delta * speed;
      } else if (!initialised.current) {
        group.rotation.y = phase;
      }
    }
    initialised.current = true;

    const targetScale = active ? 1.15 : 0.85;
    const targetOpacity = active ? 0.9 : 0.35;
    scaleState.current = reducedMotion
      ? targetScale
      : THREE.MathUtils.damp(scaleState.current, targetScale, 6, delta);
    opacityState.current = reducedMotion
      ? targetOpacity
      : THREE.MathUtils.damp(opacityState.current, targetOpacity, 6, delta);

    if (electronMesh.current) {
      electronMesh.current.scale.setScalar(scaleState.current);
    }
    if (lineRef.current) {
      lineRef.current.material.opacity = opacityState.current;
      lineRef.current.material.color.copy(active ? GREEN_BRIGHT : GREEN_LINE);
    }
  });

  return (
    <group rotation={[inclinationRad, phase, tiltZRad]} ref={orbitGroup}>
      <Line
        ref={lineRef as never}
        points={points}
        color={GREEN_LINE}
        transparent
        opacity={0.35}
        dashed
        dashSize={0.12}
        gapSize={0.1}
        lineWidth={1}
      />
      <Billboard position={[radiusX, 0, 0]}>
        <mesh ref={electronMesh} scale={0.85}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial map={texture} transparent toneMapped={false} />
        </mesh>
      </Billboard>
    </group>
  );
}
