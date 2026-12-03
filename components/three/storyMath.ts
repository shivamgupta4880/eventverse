export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smoothstep = (e0: number, e1: number, x: number) => smooth((x - e0) / (e1 - e0));

/**
 * Turns scroll progress (0..1) into a position along 4 keyframes (0..3).
 * Each keyframe gets a short "hold" so its text panel can be read while the
 * scene sits still.
 */
export function storyPosition(progress: number) {
  const s = clamp01(progress) * 3;
  const seg = Math.min(2, Math.floor(s));
  const f = s - seg;
  const hold = 0.18;
  const eased = smooth((f - hold) / (1 - hold * 2));
  return { seg, f: eased, s };
}

export type Vec3 = [number, number, number];

export function lerpVec(a: Vec3, b: Vec3, t: number): Vec3 {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}
