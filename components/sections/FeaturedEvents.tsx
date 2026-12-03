"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, ChevronLeft, ChevronRight, Clock, Flame, Gift, MapPin, SearchX, Sparkles, Timer, X } from "lucide-react";
import { events } from "@/lib/data";
import { formatEventDate, formatINR, lowestPrice } from "@/lib/format";
import { CATEGORY_STYLE, badgeClass } from "@/lib/categories";
import { formatTime } from "@/lib/tickets";
import type { EventItem } from "@/lib/types";
import { useApp, type Filter } from "@/components/ui/AppProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import Button from "@/components/ui/Button";

const FILTERS: Filter[] = ["All", "Music", "Tech", "College Fest", "Workshop", "Comedy", "Sports"];

const URGENCY = {
  "Selling fast": { icon: Flame, cls: "bg-orange-500 text-white" },
  "Few seats left": { icon: Timer, cls: "bg-rose-500 text-white" },
  Free: { icon: Gift, cls: "bg-emerald-400 text-ink" },
} as const;

/** Banner with a shimmer skeleton until the image has loaded. */
function Banner({ event }: { event: EventItem }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative aspect-[16/10] overflow-hidden ${loaded ? "" : "skeleton"}`}>
      <img
        src={event.banner}
        alt={event.bannerAlt}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        ref={(img) => {
          if (img?.complete) setLoaded(true);
        }}
        className={`h-full w-full object-cover transition-[opacity,transform] duration-700 group-hover:scale-[1.04] ${loaded ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

function DateChip({ iso }: { iso: string }) {
  const d = new Date(`${iso}T00:00:00+05:30`);
  const day = d.toLocaleDateString("en-IN", { day: "2-digit", timeZone: "Asia/Kolkata" });
  const month = d.toLocaleDateString("en-IN", { month: "short", timeZone: "Asia/Kolkata" }).toUpperCase();
  return (
    <span className="absolute right-3 top-3 flex flex-col items-center rounded-xl bg-white px-2.5 py-1.5 text-ink shadow-lg" aria-hidden="true">
      <span className="font-display text-xl font-bold leading-none">{day}</span>
      <span className="mt-0.5 text-xs font-bold leading-none tracking-wide">{month}</span>
    </span>
  );
}

function EventCard({ event }: { event: EventItem }) {
  const { openBooking, openDetails } = useApp();
  const from = lowestPrice(event.prices);
  const style = CATEGORY_STYLE[event.category];
  const urgency = event.urgency ? URGENCY[event.urgency] : null;

  return (
    <TiltCard accent={style.hex} className="group h-full overflow-hidden rounded-3xl border border-white/10 bg-[#13121f]">
      <article className="relative flex h-full flex-col" aria-labelledby={`ev-${event.id}`}>
        <div className="relative">
          <Banner event={event} />
          <span className={`absolute left-3 top-3 ${badgeClass} ${style.text}`}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: style.hex }} aria-hidden="true" />
            {event.category}
          </span>
          <DateChip iso={event.date} />
          {urgency && event.urgency && (
            <span className={`absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${urgency.cls}`}>
              <urgency.icon className="h-3.5 w-3.5" aria-hidden="true" /> {event.urgency}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 id={`ev-${event.id}`} className="font-display text-xl font-bold leading-snug text-white">
            {/* Stretched button: the whole card opens the details view. */}
            <button type="button" onClick={() => openDetails(event)} className="text-left after:absolute after:inset-0 after:rounded-3xl after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-neon-cyan">
              {event.title}
            </button>
          </h3>
          <p className="flex items-center gap-2 text-sm text-white/75">
            <Clock className="h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
            <span>
              <time dateTime={`${event.date}T${event.time}`}>{formatEventDate(event.date)}</time> · {formatTime(event.time)}
            </span>
          </p>
          <p className="flex items-start gap-2 text-sm text-white/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/50" aria-hidden="true" />
            <span className="line-clamp-1">
              {event.venue}, {event.city}
            </span>
          </p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-3">
            <p className="text-sm text-white/60">
              From
              <span className="block font-display text-[28px] font-bold leading-none text-white">{from === 0 ? "Free" : formatINR(from)}</span>
            </p>
            <Button size="sm" variant="light" className="relative z-10" onClick={() => openBooking(event)} aria-label={`Book now: ${event.title}`}>
              Book now
            </Button>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

function ComingSoonCard() {
  const { openInfo } = useApp();
  return (
    <div className="flex h-full min-h-[22rem] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center">
      <Sparkles className="h-8 w-8 text-neon-cyan" aria-hidden="true" />
      <p className="font-display text-xl font-bold text-white">More events coming soon</p>
      <p className="max-w-[16rem] text-sm text-white/65">Organizers add new shows every week. Check back, or tell us what you&apos;d like to see.</p>
      <Button size="sm" variant="outline" onClick={() => openInfo("contact")}>
        <CalendarPlus className="h-4 w-4" aria-hidden="true" /> Suggest an event
      </Button>
    </div>
  );
}

export default function FeaturedEvents() {
  const { filter, setFilter, query, setQuery } = useApp();
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const list = useMemo(() => {
    let out = events;
    if (query) {
      const text = query.text.toLowerCase();
      out = out.filter(
        (e) =>
          (!text || `${e.title} ${e.category} ${e.venue} ${e.city} ${e.lineup.join(" ")}`.toLowerCase().includes(text)) &&
          (!query.city || e.city === query.city) &&
          (!query.date || e.date >= query.date),
      );
    }
    if (filter !== "All") return out.filter((e) => e.category === filter);
    // "All" with no search shows the six featured picks.
    return query ? out : out.filter((e) => e.featured);
  }, [filter, query]);

  const asGrid = list.length > 0 && list.length <= 3;

  const updateEdges = () => {
    const el = rail.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  };

  useEffect(() => {
    rail.current?.scrollTo({ left: 0 });
    updateEdges();
  }, [list]);

  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const querySummary =
    query && [query.text && `“${query.text}”`, query.city, query.date && `from ${formatEventDate(query.date)}`].filter(Boolean).join(" · ");

  return (
    <section id="events" aria-labelledby="events-heading" className="relative scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="events-heading"
          align="left"
          eyebrow="Featured events"
          title="What's on this season"
          accent="this season"
          description="Hand-picked gigs, fests and meetups. Tap a card for details, or Book now to try the checkout."
        />

        <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {FILTERS.map((f) => {
            const active = filter === f;
            const style = f === "All" ? null : CATEGORY_STYLE[f];
            const cls = active
              ? style
                ? style.chipActive
                : "border-white bg-white text-ink"
              : style
                ? `bg-white/[0.03] ${style.chip}`
                : "border-white/20 bg-white/[0.03] text-white/80 hover:border-white/40";
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan ${cls}`}
              >
                {f}
              </button>
            );
          })}
        </div>

        {query && (
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-white/75" role="status">
            Search results for {querySummary}: {list.length} {list.length === 1 ? "event" : "events"}
            <button
              type="button"
              onClick={() => setQuery(null)}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1 text-xs text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-neon-cyan"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear search
            </button>
          </p>
        )}
      </div>

      <div className="relative mt-6">
        <AnimatePresence mode="wait">
          {list.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto flex max-w-md flex-col items-center gap-3 px-4 py-12 text-center"
            >
              <SearchX className="h-10 w-10 text-white/50" aria-hidden="true" />
              <p className="font-display text-xl font-bold text-white">No events match that yet</p>
              <p className="text-sm text-white/65">Try another city or date, or clear the search to see everything.</p>
            </motion.div>
          ) : asGrid ? (
            <motion.ul
              key={`grid-${filter}-${querySummary ?? ""}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mx-auto grid max-w-7xl justify-center gap-6 px-4 pb-6 pt-2 sm:grid-cols-[repeat(auto-fit,20rem)] sm:px-6 lg:px-8"
              aria-label="Events"
            >
              {list.map((e) => (
                <li key={e.id}>
                  <EventCard event={e} />
                </li>
              ))}
              <li>
                <ComingSoonCard />
              </li>
            </motion.ul>
          ) : (
            <motion.div key={`rail-${filter}-${querySummary ?? ""}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }} className="relative">
              <ul
                ref={rail}
                onScroll={updateEdges}
                className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-4 px-4 pb-6 pt-2 sm:scroll-px-6 sm:px-6 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
                aria-label="Events"
              >
                {list.map((e) => (
                  <li key={e.id} className="w-[82vw] max-w-[22rem] shrink-0 snap-start sm:w-[20rem]">
                    <EventCard event={e} />
                  </li>
                ))}
              </ul>
              {/* Arrows sit on the rail's edges */}
              <button type="button" onClick={() => scrollBy(-1)} disabled={edges.start} className="rail-btn absolute left-3 top-[38%] hidden -translate-y-1/2 md:grid lg:left-6" aria-label="Previous events">
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => scrollBy(1)} disabled={edges.end} className="rail-btn absolute right-3 top-[38%] hidden -translate-y-1/2 md:grid lg:right-6" aria-label="Next events">
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
