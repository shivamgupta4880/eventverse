"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { SpotLight } from "@react-three/drei";
import * as THREE from "three";

const RIGS = [
  { x: -6, color: "#7C3AED", speed: 0.45, phase: 0 },
  { x: -3, color: "#EC4899", speed: 0.6, phase: 1.3 },
  { x: 0, color: "#22D3EE", speed: 0.38, phase: 2.4 },
  { x: 3, color: "#EC4899", speed: 0.55, phase: 3.1 },
  { x: 6, color: "#7C3AED", speed: 0.5, phase: 4.2 },
];

/**
 * Moving stage lights with drei's volumetric cone, which gives the beams a
 * hazy, light-through-smoke look without post-processing.
 */
export default function Spotlights({ count, shadows, animate }: { count: number; shadows: boolean; animate: boolean }) {
  const rigs = count >= RIGS.length ? RIGS : [RIGS[0], RIGS[2], RIGS[4]].slice(0, count);
  const lights = useRef<(THREE.SpotLight | null)[]>([]);

  const aim = (l: THREE.SpotLight, rig: (typeof RIGS)[number], t: number) => {
    l.target.position.set(
      rig.x * 0.35 + Math.sin(t * rig.speed + rig.phase) * 3.2,
      0,
      0.5 + Math.cos(t * rig.speed * 0.8 + rig.phase) * 2.2,
    );
    l.target.updateMatrixWorld();
  };

  useFrame((state) => {
    if (!animate) return;
    rigs.forEach((rig, i) => {
      const l = lights.current[i];
      if (l) aim(l, rig, state.clock.elapsedTime);
    });
  });

  return (
    <>
      {rigs.map((rig, i) => (
        <SpotLight
          key={rig.x}
          ref={(l: THREE.SpotLight | null) => {
            lights.current[i] = l;
            // Aim once up front so the beam cone and the light agree on the first frame.
            if (l) aim(l, rig, 0);
          }}
          position={[rig.x, 8, -3]}
          color={rig.color}
          intensity={60}
          distance={16}
          angle={0.32}
          penumbra={0.6}
          attenuation={9}
          anglePower={4}
          radiusTop={0.12}
          radiusBottom={2.4}
          opacity={0.55}
          volumetric
          castShadow={shadows && i === Math.floor(rigs.length / 2)}
          shadow-mapSize-width={512}
          shadow-mapSize-height={512}
        />
      ))}
    </>
  );
}
