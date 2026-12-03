"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeCanvas } from "qrcode.react";
import { CalendarDays, CalendarPlus, Check, CheckCircle2, Clock, Download, Loader2, MapPin, Minus, Plus, TicketCheck, TimerReset } from "lucide-react";
import Modal, { ModalBody, ModalFooter } from "./Modal";
import Button from "./Button";
import Confetti from "./Confetti";
import TrustBadges from "./TrustBadges";
import { useApp } from "./AppProvider";
import type { EventItem } from "@/lib/types";
import { formatEventDate, formatINR } from "@/lib/format";
import { TIER_LABEL, cheapestTier, downloadBlob, formatTime, icsFor, qrPayload, type SavedTicket, type TierKey } from "@/lib/tickets";
import { ticketPng } from "@/lib/ticketImage";

const HOLD_SECONDS = 10 * 60;
const MAX_QTY = 10;
const TIERS: { key: TierKey; note: string }[] = [
  { key: "earlyBird", note: "Limited seats" },
  { key: "regular", note: "General admission" },
  { key: "vip", note: "Front zone + lounge" },
];

type Phase = "select" | "paying" | "success" | "expired";

const price = (n: number) => (n === 0 ? "Free" : formatINR(n));

export default function BookingModal({ event, onClose }: { event: EventItem | null; onClose: () => void }) {
  const titleId = useId();
  const descId = useId();
  return (
    <Modal open={!!event} onClose={onClose} labelledBy={titleId} describedBy={descId}>
      {event && <BookingFlow key={event.id} event={event} titleId={titleId} descId={descId} onClose={onClose} />}
    </Modal>
  );
}

function BookingFlow({ event, titleId, descId, onClose }: { event: EventItem; titleId: string; descId: string; onClose: () => void }) {
  const { addTicket, openMyTickets, notify } = useApp();
  const [tier, setTier] = useState<TierKey>(() => cheapestTier(event.prices));
  const [qty, setQty] = useState(1);
  const [phase, setPhase] = useState<Phase>("select");
  const [secondsLeft, setSecondsLeft] = useState(HOLD_SECONDS);
  const [ticket, setTicket] = useState<SavedTicket | null>(null);
  const payTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const qrRef = useRef<HTMLCanvasElement>(null);

  // Seat-hold countdown while choosing or paying.
  useEffect(() => {
    if (phase !== "select" && phase !== "paying") return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setPhase((p) => (p === "select" ? "expired" : p));
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(
    () => () => {
      if (payTimer.current) clearTimeout(payTimer.current);
    },
    [],
  );

  const unit = event.prices[tier];
  const total = unit * qty;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  const urgent = secondsLeft <= 60;

  const pay = () => {
    setPhase("paying");
    payTimer.current = setTimeout(() => {
      const saved: SavedTicket = {
        bookingId: `EV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
        eventId: event.id,
        title: event.title,
        date: event.date,
        time: event.time,
        venue: event.venue,
        city: event.city,
        tier,
        qty,
        total,
        bookedAt: new Date().toISOString(),
      };
      setTicket(saved);
      setPhase("success");
      addTicket(saved);
    }, 1600);
  };

  const download = async () => {
    if (!ticket || !qrRef.current) return;
    try {
      const blob = await ticketPng(ticket, qrRef.current);
      if (blob) downloadBlob(blob, `eventverse-${ticket.bookingId}.png`);
    } catch {
      notify("Couldn't create the ticket image in this browser.");
    }
  };

  const addToCalendar = () => {
    if (!ticket) return;
    downloadBlob(new Blob([icsFor(ticket)], { type: "text/calendar" }), `${event.id}.ics`);
  };

  const header = (
    <>
      <p className="eyebrow mb-2">{phase === "success" ? "Booking confirmed" : "Book tickets"}</p>
      <h2 id={titleId} className="pr-10 font-display text-[28px] font-bold leading-tight text-white">
        {event.title}
      </h2>
      <p id={descId} className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/70">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-4 w-4 text-neon-cyan" aria-hidden="true" />
          {formatEventDate(event.date)} · {formatTime(event.time)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-4 w-4 text-neon-pink" aria-hidden="true" />
          {event.venue}, {event.city}
        </span>
      </p>
    </>
  );

  if (phase === "success" && ticket) {
    return (
      <>
        <Confetti />
        <ModalBody>
          {header}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            className="mt-6 text-center"
          >
            <p className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-2 text-sm font-semibold text-emerald-300" role="status">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> Payment successful (demo)
            </p>
            <div className="mx-auto mt-6 w-fit rounded-3xl bg-white p-4 shadow-[0_20px_60px_-20px_rgba(34,211,238,0.6)]">
              <QRCodeCanvas ref={qrRef} value={qrPayload(ticket)} size={176} level="M" marginSize={1} bgColor="#ffffff" fgColor="#0B0B14" title={`Ticket QR code for booking ${ticket.bookingId}`} />
            </div>
            <dl className="mx-auto mt-6 grid max-w-xs grid-cols-2 gap-y-2 text-left text-sm">
              <dt className="text-white/60">Booking ID</dt>
              <dd className="text-right font-mono font-semibold text-white">{ticket.bookingId}</dd>
              <dt className="text-white/60">Tickets</dt>
              <dd className="text-right text-white">
                {ticket.qty} × {TIER_LABEL[ticket.tier]}
              </dd>
              <dt className="text-white/60">Paid</dt>
              <dd className="text-right font-semibold text-white">{price(ticket.total)}</dd>
            </dl>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              <Button onClick={addToCalendar}>
                <CalendarPlus className="h-4 w-4" aria-hidden="true" /> Add to calendar
              </Button>
              <Button onClick={download}>
                <Download className="h-4 w-4" aria-hidden="true" /> Download ticket
              </Button>
            </div>
            <p className="mt-4 text-xs text-white/60">Sample ticket: it looks scannable but won&apos;t open a real gate.</p>
          </motion.div>
        </ModalBody>
        <ModalFooter>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                onClose();
                openMyTickets();
              }}
            >
              <TicketCheck className="h-4 w-4" aria-hidden="true" /> My Tickets
            </Button>
            <Button variant="light" className="flex-1" onClick={onClose}>
              Done
            </Button>
          </div>
        </ModalFooter>
      </>
    );
  }

  if (phase === "expired") {
    return (
      <ModalBody>
        {header}
        <div className="py-8 text-center">
          <TimerReset className="mx-auto h-12 w-12 text-neon-pink" aria-hidden="true" />
          <p className="mt-4 font-display text-xl font-bold text-white">Your seat hold expired</p>
          <p className="mt-2 text-sm text-white/70">Seats are held for 10 minutes. Start again to pick your tickets.</p>
          <Button
            variant="light"
            className="mt-6"
            onClick={() => {
              setSecondsLeft(HOLD_SECONDS);
              setPhase("select");
            }}
          >
            Start again
          </Button>
        </div>
      </ModalBody>
    );
  }

  const paying = phase === "paying";

  return (
    <>
      <ModalBody>
        {header}
        <div
          className={`mt-5 flex items-center justify-between rounded-2xl border px-4 py-3 text-sm ${
            urgent ? "border-red-400/50 bg-red-500/10 text-red-200" : "border-white/10 bg-white/5 text-white/80"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4" aria-hidden="true" />
            Seats held for you
          </span>
          <span className="font-display text-xl font-bold tabular-nums text-white" role="timer" aria-label={`${mm} minutes ${ss} seconds left`}>
            {mm}:{ss}
          </span>
        </div>

        <fieldset className="mt-5" disabled={paying}>
          <legend className="mb-3 text-sm font-semibold text-white">Ticket type</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {TIERS.map((t) => {
              const selected = tier === t.key;
              return (
                <label
                  key={t.key}
                  className={`relative cursor-pointer rounded-2xl border p-3 transition focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-neon-cyan ${
                    selected ? "border-white bg-white text-ink" : "border-white/12 bg-white/[0.04] text-white hover:border-white/30"
                  }`}
                >
                  <input type="radio" name="tier" value={t.key} checked={selected} onChange={() => setTier(t.key)} className="sr-only" />
                  {selected && (
                    <span className="absolute right-2.5 top-2.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                  <span className="block text-sm font-semibold">{TIER_LABEL[t.key]}</span>
                  <span className={`block text-xs ${selected ? "text-ink/70" : "text-white/60"}`}>{t.note}</span>
                  <span className="mt-2 block font-display text-xl font-bold">{price(event.prices[t.key])}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5 flex items-center justify-between">
          <span id={`${titleId}-qty`} className="text-sm font-semibold text-white">
            Quantity
          </span>
          <div className="flex items-center gap-3" role="group" aria-labelledby={`${titleId}-qty`}>
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              disabled={qty <= 1 || paying}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10 active:scale-95 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-neon-cyan"
              aria-label="Decrease quantity"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <output className="w-8 text-center font-display text-xl font-bold text-white" aria-live="polite">
              {qty}
            </output>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
              disabled={qty >= MAX_QTY || paying}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition hover:bg-white/10 active:scale-95 disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-neon-cyan"
              aria-label="Increase quantity"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-6">
          <TrustBadges compact />
        </div>

        <AnimatePresence>
          {paying && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-5 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/80"
              role="status"
            >
              <Loader2 className="h-4 w-4 animate-spin text-neon-cyan" aria-hidden="true" />
              Confirming your seats with the organizer…
            </motion.p>
          )}
        </AnimatePresence>
      </ModalBody>

      <ModalFooter>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-white/60">
              {qty} × {price(unit)}
            </p>
            <p className="font-display text-[28px] font-bold leading-none text-white" aria-live="polite">
              {price(total)}
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={pay} disabled={paying} aria-busy={paying}>
            {paying ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" /> Processing
              </>
            ) : total === 0 ? (
              "Reserve free"
            ) : (
              `Pay ${formatINR(total)}`
            )}
          </Button>
        </div>
        <p className="mt-2 text-xs text-white/55">Demo checkout: no payment is taken and no card details are asked for.</p>
      </ModalFooter>
    </>
  );
}
