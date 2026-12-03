import { formatEventDate, formatINR } from "./format";
import { TIER_LABEL, formatTime, type SavedTicket } from "./tickets";

/** Draws a ticket PNG (event details + the QR from an existing canvas). */
export function ticketPng(t: SavedTicket, qr: HTMLCanvasElement): Promise<Blob | null> {
  const W = 720;
  const H = 1080;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  if (!ctx) return Promise.resolve(null);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#1c1236");
  bg.addColorStop(1, "#0b0b14");
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(0, 0, W, H, 40);
  ctx.fill();

  const font = "'Segoe UI', system-ui, sans-serif";
  ctx.fillStyle = "#67e8f9";
  ctx.font = `600 22px ${font}`;
  ctx.fillText("EVENTVERSE · ADMIT " + t.qty, 56, 84);

  ctx.fillStyle = "#ffffff";
  ctx.font = `700 52px ${font}`;
  wrap(ctx, t.title, 56, 160, W - 112, 60);

  ctx.font = `400 28px ${font}`;
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.fillText(`${formatEventDate(t.date)} · ${formatTime(t.time)}`, 56, 300);
  ctx.fillText(`${t.venue}, ${t.city}`, 56, 344);

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = `600 20px ${font}`;
  ctx.fillText("TICKET", 56, 412);
  ctx.fillText("PAID", 360, 412);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 30px ${font}`;
  ctx.fillText(`${t.qty} × ${TIER_LABEL[t.tier]}`, 56, 452);
  ctx.fillText(t.total === 0 ? "Free" : formatINR(t.total), 360, 452);

  // Perforation
  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.setLineDash([12, 10]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 510);
  ctx.lineTo(W - 40, 510);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.roundRect(W / 2 - 200, 560, 400, 400, 28);
  ctx.fill();
  ctx.drawImage(qr, W / 2 - 170, 590, 340, 340);

  ctx.fillStyle = "#ffffff";
  ctx.font = `700 30px ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.fillText(t.bookingId, W / 2, 1010);
  ctx.fillStyle = "rgba(255,255,255,0.5)";
  ctx.font = `400 18px ${font}`;
  ctx.fillText("Demo ticket: not valid for entry", W / 2, 1044);

  return new Promise((resolve) => c.toBlob(resolve, "image/png"));
}

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  let line = "";
  let yy = y;
  for (const word of text.split(" ")) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > max && line) {
      ctx.fillText(line, x, yy);
      line = word;
      yy += lh;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}
