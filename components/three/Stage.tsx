"use client";

import { useMemo } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";

/** Floor, round stage, truss and an LED-bar back wall. */
export default function Stage({ reflective }: { reflective: boolean }) {
  const bars = useMemo(
    () =>
      Array.from({ length: 13 }, (_, i) => {
        const x = -7.2 + i * 1.2;
        const h = 3.2 + Math.abs(Math.sin(i * 1.7)) * 3.2;
        const color = ["#7C3AED", "#EC4899", "#22D3EE"][i % 3];
        return { x, h, color };
      }),
    [],
  );

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        {reflective ? (
          <MeshReflectorMaterial
            resolution={512}
            blur={[300, 80]}
            mixBlur={1}
            mixStrength={18}
            roughness={0.9}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0c0a18"
            metalness={0.5}
            mirror={0.6}
          />
        ) : (
          <meshStandardMaterial color="#0d0b1a" roughness={0.55} metalness={0.4} />
        )}
      </mesh>

      {/* Stage platform with neon edge rings */}
      <group position={[0, 0, -1.2]}>
        <mesh position={[0, 0.2, 0]} receiveShadow castShadow={false}>
          <cylinderGeometry args={[5.4, 5.6, 0.4, 64]} />
          <meshStandardMaterial color="#141026" roughness={0.35} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.41, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[5.4, 0.035, 8, 96]} />
          <meshBasicMaterial color="#EC4899" toneMapped={false} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[5.62, 0.03, 8, 96]} />
          <meshBasicMaterial color="#22D3EE" toneMapped={false} />
        </mesh>
      </group>

      {/* Overhead truss */}
      <mesh position={[0, 8.2, -3]}>
        <boxGeometry args={[18, 0.25, 0.25]} />
        <meshStandardMaterial color="#26213d" roughness={0.6} metalness={0.8} />
      </mesh>
      {[-8.9, 8.9].map((x) => (
        <mesh key={x} position={[x, 4.1, -3]}>
          <boxGeometry args={[0.25, 8.2, 0.25]} />
          <meshStandardMaterial color="#26213d" roughness={0.6} metalness={0.8} />
        </mesh>
      ))}

      {/* LED bars on the back wall */}
      <group position={[0, 0, -6.5]}>
        {bars.map((b) => (
          <mesh key={b.x} position={[b.x, b.h / 2 + 0.4, 0]}>
            <boxGeometry args={[0.14, b.h, 0.14]} />
            <meshBasicMaterial color={b.color} toneMapped={false} transparent opacity={0.55} />
          </mesh>
        ))}
        <mesh position={[0, 4, -0.3]}>
          <planeGeometry args={[18, 9]} />
          <meshBasicMaterial color="#120c24" side={THREE.FrontSide} />
        </mesh>
      </group>
    </group>
  );
}
