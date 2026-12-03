"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Ticket, TicketCheck, X } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { useApp } from "./AppProvider";
import Button from "./Button";

const LINKS = [
  { id: "events", label: "Events" },
  { id: "categories", label: "Categories" },
  { id: "organizers", label: "Organizers" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar() {
  const { tickets, openMyTickets } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  const count = tickets.length;
  const ticketsLabel = count ? `My Tickets (${count})` : "My Tickets";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open ? "border-b border-white/10 bg-ink/75 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" onClick={go("top")} className="flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-neon-cyan">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-neon-purple">
            <Ticket className="h-5 w-5 text-white" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">EventVerse</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={go(l.id)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-white/75 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-neon-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button size="sm" variant="outline" onClick={openMyTickets}>
            <TicketCheck className="h-4 w-4" aria-hidden="true" />
            {ticketsLabel}
          </Button>
          <Button size="sm" variant="light" onClick={() => scrollToId("events")}>
            Get tickets
          </Button>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <button
            type="button"
            onClick={openMyTickets}
            className="relative grid h-11 w-11 place-items-center rounded-full text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-neon-cyan"
            aria-label={ticketsLabel}
          >
            <TicketCheck className="h-5 w-5" aria-hidden="true" />
            {count > 0 && (
              <span className="absolute right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-neon-cyan px-1 text-xs font-bold leading-none text-ink" aria-hidden="true">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-neon-cyan"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-4 py-4">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-white/85 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-neon-cyan"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  variant="light"
                  className="w-full"
                  onClick={() => {
                    setOpen(false);
                    scrollToId("events");
                  }}
                >
                  Get tickets
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
