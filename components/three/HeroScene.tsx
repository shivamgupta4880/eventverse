"use client";

import { Canvas } from "@react-three/fiber";
import type { DeviceTier } from "@/lib/hooks";
import Stage from "./Stage";
import Spotlights from "./Spotlights";
import Particles from "./Particles";
import Tickets from "./Tickets";
import CameraRig from "./CameraRig";

interface Props {
  tier: DeviceTier;
  reducedMotion: boolean;
  /** false pauses the render loop while the hero is off screen */
  active: boolean;
}

/**
 * The concert-stage hero. Loaded with next/dynamic (ssr: false) so three.js
 * stays out of the first page load.
 */
export default function HeroScene({ tier, reducedMotion, active }: Props) {
  const high = tier === "high";
  const animate = !reducedMotion;

  return (
    <Canvas
      dpr={[1, high ? 1.5 : 1.25]}
      shadows={high}
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 2.6, 10.5], fov: 45, near: 0.1, far: 80 }}
      gl={{ antialias: high, powerPreference: "high-performance", alpha: false, stencil: false }}
      aria-hidden="true"
    >
      <color attach="background" args={["#0B0B14"]} />
      <fog attach="fog" args={["#0B0B14", 14, 34]} />
      <ambientLight intensity={0.35} color="#b9a7ff" />
      <pointLight position={[0, 4.5, 6]} intensity={18} color="#EC4899" distance={14} />
      <pointLight position={[-4, 3, 4]} intensity={10} color="#22D3EE" distance={12} />

      <Stage reflective={high} />
      <Spotlights count={high ? 5 : 3} shadows={high} animate={animate} />
      <Particles count={high ? 520 : 140} animate={animate} />
      <Tickets castShadow={high} animate={animate} />
      <CameraRig animate={animate} />
    </Canvas>
  );
}
