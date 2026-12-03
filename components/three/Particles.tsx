"use client";

import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PALETTE = ["#7C3AED", "#EC4899", "#22D3EE", "#F5D0FE", "#FDE68A"];
const AREA = { x: 18, yMin: 0.2, yMax: 9, zMin: -6, zMax: 5 };

/**
 * Confetti and light dust as one InstancedMesh: a single draw call no matter
 * how many pieces there are.
 */
export default function Particles({ count, animate }: { count: number; animate: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const data = useMemo(() => {
    const rand = (min: number, max: number) => min + Math.random() * (max - min);
    return Array.from({ length: count }, () => ({
      x: rand(-AREA.x / 2, AREA.x / 2),
      y: rand(AREA.yMin, AREA.yMax),
      z: rand(AREA.zMin, AREA.zMax),
      speed: rand(0.15, 0.55),
      sway: rand(0.2, 0.8),
      phase: rand(0, Math.PI * 2),
      spin: rand(0.5, 2.5),
      scale: rand(0.5, 1.4),
    }));
  }, [count]);

  useLayoutEffect(() => {
    const m = mesh.current;
    if (!m) return;
    const c = new THREE.Color();
    data.forEach((d, i) => {
      c.set(PALETTE[i % PALETTE.length]);
      m.setColorAt(i, c);
      dummy.position.set(d.x, d.y, d.z);
      dummy.rotation.set(d.phase, d.phase * 0.5, 0);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.instanceMatrix.needsUpdate = true;
  }, [data, dummy]);

  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m || !animate) return;
    const t = state.clock.elapsedTime;
    const step = Math.min(dt, 0.05);
    for (let i = 0; i < data.length; i++) {
      const d = data[i];
      d.y += d.speed * step;
      if (d.y > AREA.yMax) d.y = AREA.yMin;
      dummy.position.set(d.x + Math.sin(t * d.sway + d.phase) * 0.4, d.y, d.z);
      dummy.rotation.set(t * d.spin + d.phase, t * d.spin * 0.6, d.phase);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <planeGeometry args={[0.05, 0.1]} />
      <meshBasicMaterial
        transparent
        opacity={0.85}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
}
