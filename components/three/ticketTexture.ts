import * as THREE from "three";
import QRCode from "qrcode";
import type { HeroTicket } from "@/lib/types";

export const TEX_W = 1024;
export const TEX_H = 512;
/** x position (in texture pixels) of the perforated tear line. */
const STUB_X = 720;
const NOTCH_R = 30;
const RADIUS = 40;

/** Back-face QR square, in texture pixels. Exported so the glow plane can line up with it. */
export const BACK_QR = { x: 362, y: 96, size: 300 };

function ticketShape(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.roundRect(8, 8, TEX_W - 16, TEX_H - 16, RADIUS);
}

function punchNotches(ctx: CanvasRenderingContext2D, x: number) {
  ctx.save();
  ctx.globalCompositeOperation = "destination-out";
  for (const y of [8, TEX_H - 8]) {
    ctx.beginPath();
    ctx.arc(x, y, NOTCH_R, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function perforation(ctx: CanvasRenderingContext2D, x: number) {
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 12]);
  ctx.beginPath();
  ctx.moveTo(x, NOTCH_R + 20);
  ctx.lineTo(x, TEX_H - NOTCH_R - 20);
  ctx.stroke();
  ctx.restore();
}

function drawQR(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, fg = "#0B0B14") {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const quiet = 2;
  const cell = size / (n + quiet * 2);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 18);
  ctx.fill();
  ctx.fillStyle = fg;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.modules.get(r, c)) {
        ctx.fillRect(x + (c + quiet) * cell, y + (r + quiet) * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }
}

function base(ctx: CanvasRenderingContext2D, accent: string) {
  ticketShape(ctx);
  const g = ctx.createLinearGradient(0, 0, TEX_W, TEX_H);
  g.addColorStop(0, "#1c1236");
  g.addColorStop(0.55, "#120f24");
  g.addColorStop(1, "#0d1a2a");
  ctx.fillStyle = g;
  ctx.fill();

  // Accent glow in one corner.
  const rg = ctx.createRadialGradient(140, 80, 10, 140, 80, 520);
  rg.addColorStop(0, `${accent}66`);
  rg.addColorStop(1, `${accent}00`);
  ticketShape(ctx);
  ctx.fillStyle = rg;
  ctx.fill();

  // Thin neon border.
  ticketShape(ctx);
  ctx.lineWidth = 6;
  ctx.strokeStyle = accent;
  ctx.stroke();
}

function makeTexture(canvas: HTMLCanvasElement) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function newCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  return canvas;
}

const FONT = "'Space Grotesk', 'Segoe UI', system-ui, sans-serif";

export function createTicketTextures(t: HeroTicket, index: number) {
  // Front: event name, details, and a small QR on the stub.
  const front = newCanvas();
  const f = front.getContext("2d")!;
  base(f, t.accent);

  f.fillStyle = t.accent;
  f.font = `700 26px ${FONT}`;
  f.fillText("ADMIT ONE  •  EVENTVERSE", 60, 92);

  f.fillStyle = "#ffffff";
  let size = 70;
  f.font = `700 ${size}px ${FONT}`;
  while (f.measureText(t.title).width > STUB_X - 110 && size > 40) {
    size -= 2;
    f.font = `700 ${size}px ${FONT}`;
  }
  f.fillText(t.title, 60, 200);

  f.fillStyle = "rgba(255,255,255,0.75)";
  f.font = `500 30px ${FONT}`;
  f.fillText(`${t.date}  ·  ${t.city}`, 60, 262);

  // Seat details row.
  const labels = [
    ["GATE", String(index + 2)],
    ["ROW", "F"],
    ["SEAT", String(12 + index * 3)],
  ];
  labels.forEach(([k, v], i) => {
    const x = 60 + i * 180;
    f.fillStyle = "rgba(255,255,255,0.55)";
    f.font = `600 22px ${FONT}`;
    f.fillText(k, x, 360);
    f.fillStyle = "#ffffff";
    f.font = `700 44px ${FONT}`;
    f.fillText(v, x, 412);
  });

  perforation(f, STUB_X);
  drawQR(f, `EVENTVERSE-DEMO-${index}-${t.title}`, STUB_X + 46, 146, 220);
  f.fillStyle = "rgba(255,255,255,0.7)";
  f.font = `600 20px ${FONT}`;
  f.fillText("SCAN ME", STUB_X + 110, 410);
  punchNotches(f, STUB_X);

  // Back: one big QR in the middle, for the "Scan and enter" step.
  const back = newCanvas();
  const b = back.getContext("2d")!;
  base(b, "#22D3EE");
  drawQR(b, `EVENTVERSE-DEMO-CHECKIN-${index}`, BACK_QR.x, BACK_QR.y, BACK_QR.size);
  b.fillStyle = "#22D3EE";
  b.font = `700 28px ${FONT}`;
  b.fillText("SCAN", 92, 236);
  b.fillText("AT ENTRY", 60, 276);
  b.fillStyle = "rgba(255,255,255,0.7)";
  b.font = `500 24px ${FONT}`;
  b.fillText(t.city, TEX_W - 300, 236);
  b.fillText(t.date, TEX_W - 300, 276);
  punchNotches(b, TEX_W - STUB_X);

  return { front: makeTexture(front), back: makeTexture(back) };
}
