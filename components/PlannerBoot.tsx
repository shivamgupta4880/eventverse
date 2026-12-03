"use client";

import { useEffect } from "react";

// Load the page libraries in order, then the planner script that fills in the markup.
// three.js r128 and qrcodejs are self-hosted in public/vendor so the 3D stage looks the same everywhere.
const SCRIPTS = ["vendor/qrcode.min.js", "vendor/three-r128.min.js", "planner.js"];

function load(src: string) {
  return new Promise<void>((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = () => resolve();
    s.onerror = () => resolve(); // the page still works without QR codes or the 3D stage
    document.body.appendChild(s);
  });
}

export default function PlannerBoot() {
  useEffect(() => {
    const w = window as typeof window & { __plannerBooted?: boolean };
    if (w.__plannerBooted) return;
    w.__plannerBooted = true;
    (async () => {
      for (const src of SCRIPTS) await load(src);
    })();
  }, []);
  return null;
}
