"use client";

import { useState } from "react";
import { CalendarDays, MapPin, Search } from "lucide-react";
import { cities } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { useApp } from "@/components/ui/AppProvider";
import Button from "@/components/ui/Button";

/** Event / city / date search. Filters the Featured Events carousel. */
export default function HeroSearch() {
  const { setQuery, setFilter } = useApp();
  const [text, setText] = useState("");
  const [city, setCity] = useState("");
  const [date, setDate] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = { text: text.trim(), city, date };
    setQuery(q.text || q.city || q.date ? q : null);
    setFilter("All");
    scrollToId("events");
  };

  const field =
    "w-full min-w-0 bg-transparent text-base text-white placeholder:text-white/50 outline-none [color-scheme:dark]";

  return (
    <form
      role="search"
      aria-label="Search events"
      onSubmit={submit}
      className="grid w-full grid-cols-2 gap-1 rounded-3xl border border-white/15 bg-ink/70 p-2 shadow-2xl backdrop-blur-xl md:grid-cols-[2fr_1fr_1.2fr_auto] md:items-center md:rounded-full"
    >
      <label className="col-span-2 flex items-center gap-3 rounded-full px-4 py-3 focus-within:bg-white/5 md:col-span-1">
        <Search className="h-5 w-5 shrink-0 text-neon-cyan" aria-hidden="true" />
        <span className="sr-only">Event</span>
        <input className={field} value={text} onChange={(e) => setText(e.target.value)} placeholder="Search events, artists, venues" />
      </label>
      <label className="flex items-center gap-2 rounded-full px-3 py-3 focus-within:bg-white/5 md:border-l md:border-white/10">
        <MapPin className="h-5 w-5 shrink-0 text-neon-pink" aria-hidden="true" />
        <span className="sr-only">City</span>
        <select className={`${field} cursor-pointer`} value={city} onChange={(e) => setCity(e.target.value)}>
          <option value="" className="bg-ink">Any city</option>
          {cities.map((c) => (
            <option key={c} value={c} className="bg-ink">
              {c}
            </option>
          ))}
        </select>
      </label>
      <label className="flex items-center gap-2 rounded-full px-3 py-3 focus-within:bg-white/5 md:border-l md:border-white/10">
        <CalendarDays className="h-5 w-5 shrink-0 text-violet-300" aria-hidden="true" />
        <span className="sr-only">From date</span>
        <input type="date" className={field} value={date} onChange={(e) => setDate(e.target.value)} />
      </label>
      <Button type="submit" variant="primary" size="lg" className="col-span-2 m-1 md:col-span-1 md:m-0">
        <Search className="h-4 w-4" aria-hidden="true" />
        Search
      </Button>
    </form>
  );
}
