"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import type { CategoryItem } from "@/lib/types";

const PURPLE = "#7C3AED";
const PINK = "#EC4899";
const CYAN = "#22D3EE";
const GOLD = "#F5B83D";

const CLAY = "#F4F1FF";
const INK = "#1B1530";

/**
 * Every icon uses the same clay-white, flat-shaded look so they read as one
 * set on any category colour and never go dark while rotating. Only small
 * details use ink. (The colour argument is kept for readability of the shapes.)
 */
function Mat({ color }: { color: string; glow?: number }) {
  const c = color === INK ? INK : CLAY;
  return <meshStandardMaterial color={c} emissive={c} emissiveIntensity={c === INK ? 0 : 0.18} roughness={0.55} metalness={0.05} flatShading />;
}

function Microphone() {
  return (
    <group rotation={[0, 0, -0.35]}>
      <mesh position={[0, 0.55, 0]}>
        <icosahedronGeometry args={[0.42, 1]} />
        <Mat color="#c7c2e6" glow={0.1} />
      </mesh>
      <mesh position={[0, 0.2, 0]}>
        <torusGeometry args={[0.34, 0.05, 6, 16]} />
        <Mat color={PINK} glow={0.6} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.16, 0.09, 1.0, 8]} />
        <Mat color={PURPLE} />
      </mesh>
    </group>
  );
}

function Laptop() {
  return (
    <group rotation={[0.35, 0, 0]} position={[0, -0.15, 0]}>
      <mesh position={[0, -0.3, 0.25]}>
        <boxGeometry args={[1.5, 0.07, 0.95]} />
        <Mat color="#8b86ad" glow={0.1} />
      </mesh>
      <group position={[0, -0.27, -0.22]} rotation={[-0.25, 0, 0]}>
        <mesh position={[0, 0.48, 0]}>
          <boxGeometry args={[1.5, 0.95, 0.06]} />
          <Mat color={CLAY} />
        </mesh>
        <mesh position={[0, 0.48, 0.035]}>
          <planeGeometry args={[1.32, 0.78]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>
    </group>
  );
}

function Trophy() {
  return (
    <group position={[0, -0.1, 0]}>
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[0.48, 0.22, 0.65, 7]} />
        <Mat color={GOLD} glow={0.3} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.5, 0.5, 0]} rotation={[0, 0, s * 0.2]}>
          <torusGeometry args={[0.18, 0.05, 5, 10]} />
          <Mat color={GOLD} glow={0.3} />
        </mesh>
      ))}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.4, 6]} />
        <Mat color={GOLD} glow={0.3} />
      </mesh>
      <mesh position={[0, -0.38, 0]}>
        <boxGeometry args={[0.75, 0.25, 0.5]} />
        <Mat color={PURPLE} />
      </mesh>
    </group>
  );
}

function Mask() {
  return (
    <group>
      <mesh scale={[1, 1.15, 0.45]}>
        <sphereGeometry args={[0.65, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
        <meshStandardMaterial color={CLAY} emissive={CLAY} emissiveIntensity={0.18} roughness={0.55} flatShading side={THREE.DoubleSide} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.24, 0.3, 0.27]} scale={[1, 0.6, 0.4]}>
          <sphereGeometry args={[0.13, 8, 6]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      ))}
      <mesh position={[0, -0.05, 0.25]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.22, 0.04, 5, 12, Math.PI]} />
        <meshBasicMaterial color={INK} />
      </mesh>
    </group>
  );
}

function Guitar() {
  return (
    <group rotation={[0, 0, -0.6]} position={[0.1, -0.1, 0]}>
      <mesh position={[0, -0.35, 0]} scale={[1, 1, 0.35]}>
        <icosahedronGeometry args={[0.45, 1]} />
        <Mat color={PURPLE} glow={0.35} />
      </mesh>
      <mesh position={[0, 0.05, 0]} scale={[1, 1, 0.35]}>
        <icosahedronGeometry args={[0.32, 1]} />
        <Mat color={PURPLE} glow={0.35} />
      </mesh>
      <mesh position={[0, -0.3, 0.17]}>
        <circleGeometry args={[0.12, 10]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[0.1, 0.95, 0.06]} />
        <Mat color="#c7c2e6" glow={0.1} />
      </mesh>
      <mesh position={[0, 1.15, 0]}>
        <boxGeometry args={[0.18, 0.2, 0.07]} />
        <Mat color={CYAN} glow={0.5} />
      </mesh>
    </group>
  );
}

function GradCap() {
  return (
    <group rotation={[0.35, 0, 0]}>
      <mesh position={[0, 0.2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.25, 0.07, 1.25]} />
        <Mat color={CLAY} />
      </mesh>
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[0.42, 0.46, 0.45, 8]} />
        <Mat color={CLAY} />
      </mesh>
      <mesh position={[0, 0.26, 0]}>
        <sphereGeometry args={[0.06, 6, 4]} />
        <Mat color={GOLD} glow={0.5} />
      </mesh>
      <mesh position={[0.42, 0, 0.0]} rotation={[0, 0, 0.1]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 4]} />
        <Mat color={GOLD} glow={0.5} />
      </mesh>
      <mesh position={[0.44, -0.27, 0]}>
        <coneGeometry args={[0.07, 0.18, 6]} />
        <Mat color={GOLD} glow={0.5} />
      </mesh>
    </group>
  );
}

const ICONS: Record<CategoryItem["icon"], () => React.JSX.Element> = {
  mic: Microphone,
  laptop: Laptop,
  trophy: Trophy,
  mask: Mask,
  guitar: Guitar,
  cap: GradCap,
};

/** One icon's mini scene: its own camera and lights, rendered into a drei <View>. */
export default function CategoryIcon3D({ icon, animate, hovered }: { icon: CategoryItem["icon"]; animate: boolean; hovered: boolean }) {
  const group = useRef<THREE.Group>(null);
  const Icon = ICONS[icon];

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    if (!animate) {
      g.rotation.set(0.15, -0.5, 0);
      return;
    }
    g.rotation.y += dt * (hovered ? 2.4 : 0.7);
    g.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.06;
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 3.1]} fov={38} />
      <ambientLight intensity={1.1} />
      <hemisphereLight args={["#ffffff", "#6b5f8f", 1.2]} />
      <directionalLight position={[2, 3, 3]} intensity={2.4} />
      <group ref={group}>
        <Icon />
      </group>
    </>
  );
}
