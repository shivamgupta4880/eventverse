"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Category, EventItem, SearchQuery } from "@/lib/types";
import { events } from "@/lib/data";
import { loadTickets, saveTickets, type SavedTicket } from "@/lib/tickets";
import BookingModal from "./BookingModal";
import EventDetailModal from "./EventDetailModal";
import MyTicketsModal from "./MyTicketsModal";
import InfoModal, { type InfoKey } from "./InfoModal";

export type Filter = "All" | Category;

interface AppState {
  filter: Filter;
  setFilter: (f: Filter) => void;
  query: SearchQuery | null;
  setQuery: (q: SearchQuery | null) => void;
  openBooking: (event: EventItem) => void;
  openDetails: (event: EventItem) => void;
  openMyTickets: () => void;
  openInfo: (key: InfoKey) => void;
  tickets: SavedTicket[];
  addTicket: (t: SavedTicket) => void;
  notify: (message: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState<SearchQuery | null>(null);
  const [booking, setBooking] = useState<EventItem | null>(null);
  const [details, setDetails] = useState<EventItem | null>(null);
  const [ticketsOpen, setTicketsOpen] = useState(false);
  const [info, setInfo] = useState<InfoKey | null>(null);
  const [tickets, setTickets] = useState<SavedTicket[]>([]);
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((text: string) => {
    setToast({ id: Date.now(), text });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  // Saved tickets live in this browser only.
  useEffect(() => setTickets(loadTickets()), []);

  const addTicket = useCallback(
    (t: SavedTicket) => {
      setTickets((prev) => {
        const next = [t, ...prev.filter((p) => p.bookingId !== t.bookingId)];
        const ok = saveTickets(next);
        notify(ok ? "Added to My Tickets" : "Booked. This browser can't save tickets, so keep the QR handy.");
        return next;
      });
    },
    [notify],
  );

  const openBooking = useCallback((e: EventItem) => {
    setDetails(null);
    setBooking(e);
  }, []);

  // Shared links (#event-<id>) open that event's details.
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#event-([a-z0-9-]+)$/);
      const ev = m && events.find((e) => e.id === m[1]);
      if (ev) setDetails(ev);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const value = useMemo<AppState>(
    () => ({
      filter,
      setFilter,
      query,
      setQuery,
      openBooking,
      openDetails: setDetails,
      openMyTickets: () => setTicketsOpen(true),
      openInfo: setInfo,
      tickets,
      addTicket,
      notify,
    }),
    [filter, query, openBooking, tickets, addTicket, notify],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <EventDetailModal event={details} onClose={() => setDetails(null)} />
      <BookingModal event={booking} onClose={() => setBooking(null)} />
      <MyTicketsModal open={ticketsOpen} onClose={() => setTicketsOpen(false)} />
      <InfoModal which={info} onClose={() => setInfo(null)} />
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.p
              key={toast.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              className="flex items-center gap-2 rounded-full border border-white/15 bg-[#17142b]/95 px-5 py-3 text-sm text-white shadow-2xl backdrop-blur"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              {toast.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}
