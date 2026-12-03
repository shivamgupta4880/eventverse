"use client";

import { Smartphone, Ticket } from "lucide-react";
import { scrollToId } from "@/lib/scroll";
import { useApp } from "@/components/ui/AppProvider";
import type { InfoKey } from "@/components/ui/InfoModal";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import TrustBadges from "@/components/ui/TrustBadges";

type FooterLink = { label: string; section?: string; info?: InfoKey };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Events", section: "events" },
      { label: "Categories", section: "categories" },
      { label: "FAQ", section: "faq" },
    ],
  },
  {
    title: "Organizers",
    links: [
      { label: "Organizers", section: "organizers" },
      { label: "Pricing", section: "pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", info: "about" },
      { label: "Contact", info: "contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", info: "terms" },
      { label: "Privacy", info: "privacy" },
      { label: "Refund Policy", info: "refunds" },
    ],
  },
];

/** Simple generic glyphs; links are placeholders for the client's real profiles. */
const SOCIALS = [
  { name: "Instagram", d: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none"/>' },
  { name: "X", d: '<path d="M4 4l16 16M20 4L4 20"/>' },
  { name: "YouTube", d: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/>' },
  { name: "LinkedIn", d: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V16M8 7.5v.01M11.5 16v-5.5M11.5 13c0-1.6 1-2.5 2.3-2.5s2.2.9 2.2 2.5v3"/>' },
];

export function Cta() {
  return (
    <section aria-labelledby="cta-heading" className="relative px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      <Reveal className="cta-gradient relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
        <div aria-hidden="true" className="cta-orbs pointer-events-none absolute inset-0" />
        <h2 id="cta-heading" className="relative font-display text-[40px] font-bold leading-[1.05] tracking-tight text-white sm:text-[64px]">
          Your next event starts here
        </h2>
        <p className="relative mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-xl">
          Grab a ticket for tonight, or put your own show on sale in the next ten minutes.
        </p>
        <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" variant="light" onClick={() => scrollToId("events")}>
            Explore events
          </Button>
          <Button size="lg" variant="outline" className="!border-white/50" onClick={() => scrollToId("organizers")}>
            Host an event
          </Button>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { openInfo, notify } = useApp();

  const linkClass = "rounded text-sm text-white/70 transition hover:text-white focus-visible:outline-2 focus-visible:outline-neon-cyan";

  return (
    <footer className="border-t border-white/10 bg-[#08080f]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.3fr_2fr] lg:px-8">
        <div className="max-w-sm">
          <p className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-neon-purple">
              <Ticket className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold text-white">EventVerse</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Discover, book and host events across India. This page is a product demo: events, numbers and testimonials are sample data.
          </p>

          <ul className="mt-5 flex gap-2" aria-label="Social media">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <button
                  type="button"
                  onClick={() => notify(`Demo: the ${s.name} profile link goes here.`)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/12 text-white/75 transition hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-neon-cyan"
                  aria-label={`EventVerse on ${s.name}`}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.d }} />
                </button>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-white/50">Get the app</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["iPhone", "Android"].map((os) => (
              <button
                key={os}
                type="button"
                onClick={() => notify(`The ${os} app is coming soon.`)}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-left transition hover:border-white/35 focus-visible:outline-2 focus-visible:outline-neon-cyan"
              >
                <Smartphone className="h-5 w-5 text-white/70" aria-hidden="true" />
                <span className="leading-tight">
                  <span className="block text-xs text-white/55">Coming soon</span>
                  <span className="block text-sm font-semibold text-white">App for {os}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{col.title}</p>
              <ul className="mt-3 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.section ? (
                      <a
                        href={`#${l.section}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToId(l.section!);
                        }}
                        className={linkClass}
                      >
                        {l.label}
                      </a>
                    ) : (
                      <button type="button" onClick={() => openInfo(l.info!)} className={linkClass}>
                        {l.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <TrustBadges compact />
          <p className="text-xs text-white/50">© 2026 EventVerse demo. Built with Next.js, React Three Fiber and GSAP.</p>
        </div>
      </div>
    </footer>
  );
}
