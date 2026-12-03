"use client";

import { useId } from "react";
import { QRCodeSVG } from "qrcode.react";
import { CalendarPlus, Ticket } from "lucide-react";
import Modal, { ModalBody } from "./Modal";
import Button from "./Button";
import { useApp } from "./AppProvider";
import { scrollToId } from "@/lib/scroll";
import { formatEventDate, formatINR } from "@/lib/format";
import { TIER_LABEL, downloadBlob, formatTime, icsFor, qrPayload } from "@/lib/tickets";

export default function MyTicketsModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const titleId = useId();
  const { tickets } = useApp();

  return (
    <Modal open={open} onClose={onClose} labelledBy={titleId} size="lg">
      <ModalBody>
        <p className="eyebrow mb-2">Saved on this device</p>
        <h2 id={titleId} className="font-display text-[28px] font-bold text-white">
          My Tickets
        </h2>

        {tickets.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-white/15 p-8 text-center">
            <Ticket className="mx-auto h-10 w-10 text-white/40" aria-hidden="true" />
            <p className="mt-4 font-display text-xl font-bold text-white">No tickets yet</p>
            <p className="mt-2 text-sm text-white/65">Book any event and its QR ticket will show up here.</p>
            <Button
              variant="light"
              className="mt-6"
              onClick={() => {
                onClose();
                scrollToId("events");
              }}
            >
              Browse events
            </Button>
          </div>
        ) : (
          <ul className="mt-6 grid gap-4">
            {tickets.map((t) => (
              <li key={t.bookingId} className="ticket-card relative flex overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-[#211640] to-[#10101f]">
                <div className="min-w-0 flex-1 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neon-cyan">
                    Admit {t.qty} · {TIER_LABEL[t.tier]}
                  </p>
                  <p className="mt-1 truncate font-display text-xl font-bold text-white">{t.title}</p>
                  <p className="mt-1 text-sm text-white/70">
                    {formatEventDate(t.date)} · {formatTime(t.time)}
                  </p>
                  <p className="truncate text-sm text-white/70">
                    {t.venue}, {t.city}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-white/60">
                    <span className="font-mono text-sm font-semibold text-white">{t.bookingId}</span>
                    <span>{t.total === 0 ? "Free" : formatINR(t.total)}</span>
                    <button
                      type="button"
                      onClick={() => downloadBlob(new Blob([icsFor(t)], { type: "text/calendar" }), `${t.eventId}.ics`)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-white/80 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-neon-cyan"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" /> Calendar
                    </button>
                  </div>
                </div>
                <div className="relative grid shrink-0 place-items-center border-l-2 border-dashed border-white/15 p-4">
                  <div className="rounded-xl bg-white p-2">
                    <QRCodeSVG value={qrPayload(t)} size={84} level="M" title={`QR for ${t.bookingId}`} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 text-xs text-white/50">Demo tickets are stored in this browser only and aren&apos;t valid for entry.</p>
      </ModalBody>
    </Modal>
  );
}
