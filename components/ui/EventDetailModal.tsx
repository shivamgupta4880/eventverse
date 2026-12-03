"use client";

import { useId } from "react";
import { CalendarDays, Clock, Link2, MapPin, Users } from "lucide-react";
import Modal, { ModalBody, ModalFooter } from "./Modal";
import Button from "./Button";
import { useApp } from "./AppProvider";
import TrustBadges from "./TrustBadges";
import type { EventItem } from "@/lib/types";
import { CATEGORY_STYLE, badgeClass } from "@/lib/categories";
import { formatEventDate, formatINR, lowestPrice } from "@/lib/format";
import { TIER_LABEL, formatTime, type TierKey } from "@/lib/tickets";

export function eventLink(id: string) {
  const { origin, pathname, search } = window.location;
  return `${origin}${pathname}${search}#event-${id}`;
}

/** Copies an event link; falls back to a hidden textarea where the Clipboard API is blocked. */
export async function copyEventLink(id: string) {
  const url = eventLink(id);
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export default function EventDetailModal({ event, onClose }: { event: EventItem | null; onClose: () => void }) {
  const titleId = useId();
  return (
    <Modal open={!!event} onClose={onClose} labelledBy={titleId} size="lg">
      {event && <Details event={event} titleId={titleId} />}
    </Modal>
  );
}

function Details({ event, titleId }: { event: EventItem; titleId: string }) {
  const { openBooking, notify } = useApp();
  const style = CATEGORY_STYLE[event.category];
  const from = lowestPrice(event.prices);
  const share = async () => notify((await copyEventLink(event.id)) ? "Link copied" : "Couldn't copy the link in this browser");

  return (
    <>
      <ModalBody className="!p-0">
        <div className="relative aspect-[16/8] overflow-hidden">
          <img src={event.banner} alt={event.bannerAlt} width={640} height={400} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120f22] via-transparent to-transparent" />
          <span className={`absolute left-5 top-5 ${badgeClass} ${style.text}`}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: style.hex }} aria-hidden="true" />
            {event.category}
          </span>
        </div>
        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h2 id={titleId} className="font-display text-[28px] font-bold leading-tight text-white">
              {event.title}
            </h2>
            <Button size="sm" variant="outline" onClick={share}>
              <Link2 className="h-4 w-4" aria-hidden="true" /> Share event
            </Button>
          </div>

          <ul className="mt-4 grid gap-2 text-sm text-white/80 sm:grid-cols-3">
            <li className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 shrink-0 text-neon-cyan" aria-hidden="true" />
              {formatEventDate(event.date)}
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4 shrink-0 text-neon-cyan" aria-hidden="true" />
              {formatTime(event.time)} onwards
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-neon-cyan" aria-hidden="true" />
              {event.city}
            </li>
          </ul>

          <p className="mt-5 text-base leading-relaxed text-white/80">{event.description}</p>

          <h3 className="mt-6 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/60">
            <Users className="h-4 w-4" aria-hidden="true" /> {event.category === "Tech" ? "Speakers & sessions" : "Lineup"}
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {event.lineup.map((l) => (
              <li key={l} className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-sm text-white/85">
                {l}
              </li>
            ))}
          </ul>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/60">Venue</h3>
          <div className="mt-3 overflow-hidden rounded-2xl border border-white/10">
            <img src="map.svg" alt={`Illustrative map pin for ${event.venue}`} width={800} height={400} className="aspect-[2/1] w-full object-cover" loading="lazy" />
            <p className="flex items-center justify-between gap-3 bg-white/[0.04] px-4 py-3 text-sm">
              <span className="font-medium text-white">
                {event.venue}, {event.city}
              </span>
              <span className="text-xs text-white/50">Map is illustrative</span>
            </p>
          </div>

          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/60">Tickets</h3>
          <ul className="mt-3 divide-y divide-white/10 rounded-2xl border border-white/10">
            {(Object.keys(event.prices) as TierKey[]).map((k) => (
              <li key={k} className="flex items-center justify-between px-4 py-3 text-sm">
                <span className="text-white/85">{TIER_LABEL[k]}</span>
                <span className="font-semibold text-white">{event.prices[k] === 0 ? "Free" : formatINR(event.prices[k])}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <TrustBadges compact />
          </div>
        </div>
      </ModalBody>
      <ModalFooter>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            From
            <span className="block font-display text-[28px] font-bold leading-none text-white">{from === 0 ? "Free" : formatINR(from)}</span>
          </p>
          <Button variant="primary" size="lg" onClick={() => openBooking(event)}>
            Book now
          </Button>
        </div>
      </ModalFooter>
    </>
  );
}
