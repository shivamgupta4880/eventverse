"use client";

import { useCallback, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { heroTickets } from "@/lib/data";
import { story } from "@/lib/store";
import Ticket3D from "./Ticket3D";
import { lerp, lerpVec, smoothstep, storyPosition, type Vec3 } from "./storyMath";

/** The ticket that gets "booked" in the story (Neon Nights Live). */
export const CHOSEN = 0;

interface Pose {
  p: Vec3;
  r: Vec3;
  s: number;
  /** face brightness, 1 = normal */
  b: number;
}

// Keyframe 0: hero. Tickets float in a loose cluster above the stage.
const HERO: Pose[] = [
  { p: [-1.25, 3.55, -0.4], r: [0.12, 0.45, 0.1], s: 1, b: 1 },
  { p: [1.3, 2.85, 0.5], r: [-0.08, -0.45, -0.08], s: 1, b: 1 },
  { p: [-0.95, 1.85, 1.1], r: [0.18, 0.3, -0.14], s: 1, b: 1 },
  { p: [1.45, 4.35, -1.3], r: [0.1, -0.3, 0.18], s: 1, b: 1 },
];

// Keyframe 1: "Find events". Tickets fan out like a hand of cards.
const FAN: Pose[] = [0, 1, 2, 3].map((i) => {
  const a = (i - 1.5) * 0.3;
  return { p: [Math.sin(a) * 3.4, 1.7 + Math.cos(a) * 0.9, 0.6 + i * 0.05] as Vec3, r: [0, -a * 0.25, -a] as Vec3, s: 1, b: 1 };
});

// Keyframe 2: "Book in seconds". The chosen ticket flies to the front.
const BOOK: Pose[] = [0, 1, 2, 3].map((i) => {
  if (i === CHOSEN) return { p: [0, 2.35, 3.1] as Vec3, r: [0.02, -0.18, 0.02] as Vec3, s: 1.08, b: 1.25 };
  const slot = [-2.6, 0, 2.6][[1, 2, 3].indexOf(i)];
  return { p: [slot, 3.1, -2.6] as Vec3, r: [0.1, -slot * 0.08, 0] as Vec3, s: 0.85, b: 0.35 };
});

// Keyframe 3: "Scan and enter". The chosen ticket turns to show its QR.
const SCAN: Pose[] = BOOK.map((pose, i) =>
  i === CHOSEN ? { p: [0, 2.35, 3.3] as Vec3, r: [0, Math.PI, 0] as Vec3, s: 1.08, b: 1.25 } : { ...pose, b: 0.2 },
);

const KEYS = [HERO, FAN, BOOK, SCAN];

export default function Tickets({ castShadow, animate }: { castShadow: boolean; animate: boolean }) {
  const groups = useRef<(THREE.Group | null)[]>([]);
  const faces = useRef<THREE.MeshStandardMaterial[][]>([]);
  const glow = useRef<THREE.MeshBasicMaterial | null>(null);

  const setGlow = useCallback((m: THREE.MeshBasicMaterial | null) => {
    glow.current = m;
  }, []);
  const faceSetters = useRef(
    [0, 1, 2, 3].map((i) => (m: THREE.MeshStandardMaterial[]) => {
      faces.current[i] = m;
    }),
  );

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const { seg, f, s } = storyPosition(story.progress);
    const from = KEYS[seg];
    const to = KEYS[seg + 1];
    const heroWeight = 1 - Math.min(1, s);
    const damp = 1 - Math.exp(-dt * 6);

    for (let i = 0; i < 4; i++) {
      const g = groups.current[i];
      if (!g) continue;
      const a = from[i];
      const b = to[i];
      const p = lerpVec(a.p, b.p, f);
      const r = lerpVec(a.r, b.r, f);
      let sc = lerp(a.s, b.s, f);

      if (animate) {
        // Gentle float, strongest in the hero, calmer once the story starts.
        const float = 0.35 + 0.65 * heroWeight;
        p[1] += Math.sin(t * 0.9 + i * 1.7) * 0.09 * float;
        r[1] += Math.sin(t * 0.35 + i * 2.1) * 0.35 * heroWeight;
        r[0] += Math.sin(t * 0.5 + i) * 0.05 * float;
        // A little "pop" as the chosen ticket lands in front.
        if (i === CHOSEN) sc *= 1 + Math.sin(smoothstep(1.2, 2, s) * Math.PI) * 0.06;
      }

      // Ease toward the target so scroll jumps never snap.
      g.position.x += (p[0] - g.position.x) * damp;
      g.position.y += (p[1] - g.position.y) * damp;
      g.position.z += (p[2] - g.position.z) * damp;
      g.rotation.x += (r[0] - g.rotation.x) * damp;
      g.rotation.y += (r[1] - g.rotation.y) * damp;
      g.rotation.z += (r[2] - g.rotation.z) * damp;
      const cur = g.scale.x + (sc - g.scale.x) * damp;
      g.scale.setScalar(cur);

      const bright = lerp(a.b, b.b, f);
      for (const m of faces.current[i] ?? []) m.emissiveIntensity = 0.55 * bright;
    }

    // QR glow builds as the ticket finishes turning, then pulses.
    if (glow.current) {
      const on = smoothstep(2.55, 2.95, s);
      const pulse = animate ? 0.75 + Math.sin(t * 4) * 0.25 : 1;
      glow.current.opacity = on * pulse;
    }
  });

  return (
    <>
      {heroTickets.map((ticket, i) => (
        <Ticket3D
          key={ticket.title}
          ref={(g) => {
            groups.current[i] = g;
            // Start each ticket at its hero pose so the first frame isn't a fly-in.
            if (g && g.userData.init !== true) {
              g.userData.init = true;
              g.position.set(...HERO[i].p);
              g.rotation.set(...HERO[i].r);
            }
          }}
          data={ticket}
          index={i}
          castShadow={castShadow}
          onGlow={i === CHOSEN ? setGlow : undefined}
          onFaces={faceSetters.current[i]}
        />
      ))}
    </>
  );
}
