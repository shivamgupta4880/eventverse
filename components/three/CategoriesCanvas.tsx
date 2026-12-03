"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { View } from "@react-three/drei";

/** Clears the whole canvas each frame before the views draw into their own rectangles. */
function Clear() {
  useFrame(({ gl }) => {
    gl.setScissorTest(false);
    gl.clear(true, true, true);
  }, -1);
  return null;
}

/**
 * One shared WebGL canvas for all six category icons. Each card renders a
 * drei <View>, and this fixed, click-through canvas draws every view into the
 * card's on-screen rectangle. Six icons, one GL context.
 */
export default function CategoriesCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 20 }}
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, stencil: false }}
      aria-hidden="true"
    >
      <Clear />
      <View.Port />
    </Canvas>
  );
}
