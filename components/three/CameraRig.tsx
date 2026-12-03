"use client";

import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { pointer, story } from "@/lib/store";
import { lerp, storyPosition } from "./storyMath";

// Camera position and look-at target for each story keyframe.
const POS = [
  new THREE.Vector3(0, 2.6, 10.5), // hero
  new THREE.Vector3(0, 3.8, 8.6), // find events
  new THREE.Vector3(0.7, 2.7, 7.4), // book in seconds
  new THREE.Vector3(-0.5, 2.5, 7.0), // scan and enter
];
const LOOK = [
  new THREE.Vector3(0, 2.6, 0),
  new THREE.Vector3(0, 2.1, 0.4),
  new THREE.Vector3(0, 2.35, 2.6),
  new THREE.Vector3(0, 2.35, 2.9),
];
/**
 * On wide screens the copy sits on the left, so the camera slides left by
 * this much at each keyframe, pushing the scene into the right half.
 */
const WIDE_SHIFT = [3.4, 2.6, 1.35, 1.35];

/**
 * Flies the camera along a smooth curve through the keyframes as the story
 * scrolls, and adds a gentle mouse parallax on top.
 */
export default function CameraRig({ animate }: { animate: boolean }) {
  const { camera, size } = useThree();
  const path = useMemo(() => new THREE.CatmullRomCurve3(POS, false, "centripetal"), []);
  const look = useMemo(() => new THREE.Vector3().copy(LOOK[0]), []);
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, dt) => {
    const aspect = size.width / size.height;
    const { seg, f } = storyPosition(story.progress);
    const t = (seg + f) / 3;

    path.getPoint(t, targetPos);
    targetLook.lerpVectors(LOOK[seg], LOOK[seg + 1], f);

    // Layout: shift right on wide screens, pull back and drop the aim on tall ones.
    if (aspect > 1.15) {
      const shift = lerp(WIDE_SHIFT[seg], WIDE_SHIFT[seg + 1], f);
      targetPos.x -= shift;
      targetLook.x -= shift;
    } else {
      const pullBack = aspect < 0.8 ? 6 : 3;
      targetPos.z += pullBack;
      targetLook.y -= 1.1;
      targetPos.y -= 0.4;
    }

    if (animate) {
      targetPos.x += pointer.x * 0.55;
      targetPos.y += pointer.y * 0.3;
    }

    const k = animate ? 1 - Math.exp(-dt * 3.5) : 1;
    camera.position.lerp(targetPos, k);
    look.lerp(targetLook, k);
    camera.lookAt(look);
  });

  return null;
}
