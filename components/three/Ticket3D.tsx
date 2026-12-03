"use client";

import { forwardRef, useEffect, useMemo } from "react";
import * as THREE from "three";
import type { HeroTicket } from "@/lib/types";
import { BACK_QR, TEX_H, TEX_W, createTicketTextures } from "./ticketTexture";

export const TICKET_W = 2.4;
export const TICKET_H = TICKET_W * (TEX_H / TEX_W);

/** Radial glow texture shared by every ticket's QR halo. */
let glowTexture: THREE.CanvasTexture | null = null;
function getGlowTexture() {
  if (glowTexture) return glowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  glowTexture = new THREE.CanvasTexture(c);
  return glowTexture;
}

interface Props {
  data: HeroTicket;
  index: number;
  castShadow?: boolean;
  /** Receives the halo material so the parent can fade the QR glow in. */
  onGlow?: (m: THREE.MeshBasicMaterial | null) => void;
  /** Receives the face materials so the parent can dim background tickets. */
  onFaces?: (m: THREE.MeshStandardMaterial[]) => void;
}

const Ticket3D = forwardRef<THREE.Group, Props>(function Ticket3D({ data, index, castShadow, onGlow, onFaces }, ref) {
  const { front, back } = useMemo(() => createTicketTextures(data, index), [data, index]);

  const [frontMat, backMat] = useMemo(() => {
    const make = (map: THREE.Texture) =>
      new THREE.MeshStandardMaterial({
        map,
        emissiveMap: map,
        emissive: new THREE.Color("#ffffff"),
        emissiveIntensity: 0.55,
        roughness: 0.35,
        metalness: 0.15,
        alphaTest: 0.5,
        transparent: false,
      });
    return [make(front), make(back)];
  }, [front, back]);

  const glowMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        map: getGlowTexture(),
        color: new THREE.Color("#22D3EE"),
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }),
    [],
  );

  useEffect(() => {
    onGlow?.(glowMat);
    onFaces?.([frontMat, backMat]);
    return () => onGlow?.(null);
  }, [glowMat, frontMat, backMat, onGlow, onFaces]);

  useEffect(
    () => () => {
      front.dispose();
      back.dispose();
      frontMat.dispose();
      backMat.dispose();
      glowMat.dispose();
    },
    [front, back, frontMat, backMat, glowMat],
  );

  // The QR sits in the middle of the back face; size its halo to match.
  const qrWorld = (BACK_QR.size / TEX_W) * TICKET_W;

  return (
    <group ref={ref}>
      <mesh material={frontMat} castShadow={castShadow} position={[0, 0, 0.008]}>
        <planeGeometry args={[TICKET_W, TICKET_H]} />
      </mesh>
      <mesh material={backMat} rotation={[0, Math.PI, 0]} position={[0, 0, -0.008]}>
        <planeGeometry args={[TICKET_W, TICKET_H]} />
      </mesh>
      <mesh material={glowMat} rotation={[0, Math.PI, 0]} position={[0, 0, -0.03]}>
        <planeGeometry args={[qrWorld * 2.4, qrWorld * 2.4]} />
      </mesh>
    </group>
  );
});

export default Ticket3D;
