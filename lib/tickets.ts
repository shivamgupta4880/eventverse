import type { EventItem } from "./types";

export type TierKey = "earlyBird" | "regular" | "vip";

export const TIER_LABEL: Record<TierKey, string> = {
  earlyBird: "Early Bird",
  regular: "Regular",
  vip: "VIP",
};

export interface SavedTicket {
  bookingId: string;
  eventId: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  tier: TierKey;
  qty: number;
  total: number;
  bookedAt: string;
}

const KEY = "eventverse.tickets.v1";

/** localStorage can be missing, full or blocked (private mode, sandboxed frames). Never throw. */
export function loadTickets(): SavedTicket[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTickets(list: SavedTicket[]): boolean {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
    return true;
  } catch {
    return false;
  }
}

/** The cheapest tier is the one the card's "From" price refers to, so it's the default. */
export function cheapestTier(prices: EventItem["prices"]): TierKey {
  return (Object.keys(prices) as TierKey[]).reduce((a, b) => (prices[b] < prices[a] ? b : a));
}

export function qrPayload(t: Pick<SavedTicket, "bookingId" | "eventId" | "tier" | "qty">) {
  return JSON.stringify({ demo: true, booking: t.bookingId, event: t.eventId, tier: t.tier, qty: t.qty });
}

/** 12-hour time like "8:30 PM" from "20:30". */
export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Builds an .ics calendar file for a booked ticket (IST, 3-hour slot). */
export function icsFor(t: SavedTicket) {
  const start = t.date.replace(/-/g, "") + "T" + t.time.replace(":", "") + "00";
  const [h, m] = t.time.split(":").map(Number);
  const endH = String(Math.min(23, h + 3)).padStart(2, "0");
  const end = t.date.replace(/-/g, "") + "T" + endH + String(m).padStart(2, "0") + "00";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EventVerse//Demo//EN",
    "BEGIN:VEVENT",
    `UID:${t.bookingId}@eventverse.demo`,
    `DTSTART;TZID=Asia/Kolkata:${start}`,
    `DTEND;TZID=Asia/Kolkata:${end}`,
    `SUMMARY:${t.title}`,
    `LOCATION:${t.venue}\\, ${t.city}`,
    `DESCRIPTION:EventVerse demo booking ${t.bookingId} (${t.qty} × ${TIER_LABEL[t.tier]})`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
