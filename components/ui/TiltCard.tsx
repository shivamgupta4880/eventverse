"use client";

import { useRef } from "react";

interface Props {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  /** Hover border / glow colour (category colour). */
  accent?: string;
}

/**
 * Subtle 3D tilt plus a gentle lift on hover. Writes CSS variables directly
 * (no React re-renders). Off for touch and for reduced motion (globals.css).
 */
export default function TiltCard({ children, className = "", maxTilt = 4, accent = "#7C3AED" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(0.5 - py) * maxTilt}deg`);
      el.style.setProperty("--ry", `${(px - 0.5) * maxTilt}deg`);
      el.style.setProperty("--gx", `${px * 100}%`);
      el.style.setProperty("--gy", `${py * 100}%`);
    });
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="h-full [perspective:1000px]">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`tilt ${className}`}
        style={{ "--cat": accent } as React.CSSProperties}
      >
        {children}
        <span aria-hidden="true" className="tilt-glare" />
      </div>
    </div>
  );
}
