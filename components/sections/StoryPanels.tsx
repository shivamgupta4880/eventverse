"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, CreditCard, Search, ScanLine, Smartphone, Timer } from "lucide-react";
import { events } from "@/lib/data";
import { formatEventDate, formatINR } from "@/lib/format";

export const STEPS = [
  {
    n: "01",
    title: "Find events",
    icon: Search,
    body: "Browse concerts, fests, meetups and workshops near you. Filter by city, date and price in a couple of taps.",
    chips: ["Near me", "This weekend", "Under ₹500"],
  },
  {
    n: "02",
    title: "Book in seconds",
    icon: CreditCard,
    body: "Pick a ticket type and pay with UPI or card. No sign-up walls and no surprise fees at the last step.",
    chips: ["UPI", "Cards", "Netbanking"],
  },
  {
    n: "03",
    title: "Scan and enter",
    icon: ScanLine,
    body: "Your QR ticket lives in the app and your inbox. Show it at the gate, get scanned, walk straight in.",
    chips: ["Works offline", "Instant check-in"],
  },
];

const demoEvent = events[0];
const demoQty = 2;

/** The checkout card that appears in step 2 (and statically for reduced motion). */
export function CheckoutCard({ compact = false }: { compact?: boolean }) {
  const total = demoEvent.prices.regular * demoQty;
  return (
    <div className="glass-strong rounded-3xl p-5 text-left">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neon-cyan">Checkout</p>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">
          <Timer className="h-3.5 w-3.5" aria-hidden="true" /> 09:42
        </p>
      </div>
      <p className="mt-3 font-display text-lg font-bold text-white">{demoEvent.title}</p>
      {!compact && (
        <p className="text-sm text-white/65">
          {formatEventDate(demoEvent.date)} · {demoEvent.city}
        </p>
      )}
      <div className="mt-4 flex items-center justify-between text-sm text-white/80">
        <span>Regular × {demoQty}</span>
        <span className="font-semibold text-white">{formatINR(total)}</span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-neon-purple to-[#BE185D] px-4 py-3 text-sm font-semibold text-white">
        <span className="inline-flex items-center gap-2">
          <Smartphone className="h-4 w-4" aria-hidden="true" /> Pay with UPI
        </span>
        <span>{formatINR(total)}</span>
      </div>
    </div>
  );
}

export function CheckedInBadge() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 bg-emerald-500/90 px-5 py-2.5 font-display text-base font-bold text-white shadow-[0_0_40px_-4px_rgba(16,185,129,0.9)]">
      <BadgeCheck className="h-5 w-5" aria-hidden="true" /> Checked in ✓
    </div>
  );
}

function StepText({ index }: { index: number }) {
  const step = STEPS[index];
  const Icon = step.icon;
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-neon-purple/80 to-neon-pink/80">
          <Icon className="h-5 w-5 text-white" aria-hidden="true" />
        </span>
        <span className="font-display text-sm font-bold tracking-[0.2em] text-white/60">STEP {step.n}</span>
      </div>
      <h3 className="mt-4 font-display text-[28px] font-bold leading-tight text-white sm:text-[40px]">{step.title}</h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-white/90">{step.body}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {step.chips.map((c) => (
          <li key={c} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
            {c}
          </li>
        ))}
      </ul>
    </>
  );
}

/**
 * Text panels laid over the sticky 3D scene. `step` 1..3 picks the panel;
 * 0 means the hero is showing and no panel is drawn.
 */
export function StoryOverlay({ step }: { step: number }) {
  return (
    <>
      {/* Screen readers get all three steps as one list; the animated panels are decorative. */}
      <ol className="sr-only">
        {STEPS.map((s) => (
          <li key={s.n}>
            {s.title}: {s.body}
          </li>
        ))}
      </ol>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <AnimatePresence mode="wait">
          {step > 0 && (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-4 bottom-6 sm:inset-x-8 lg:bottom-auto lg:left-[6vw] lg:right-auto lg:top-1/2 lg:w-[min(30rem,40vw)] lg:-translate-y-1/2"
            >
              <div className="rounded-3xl border border-white/10 bg-[#0B0B14]/85 p-5 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:p-7">
                <StepText index={step - 1} />
              </div>
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.25, type: "spring", stiffness: 240, damping: 22 }}
                  className="mt-4 hidden max-w-sm sm:block lg:mt-8"
                >
                  <CheckoutCard />
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step === 3 && (
            <motion.div
              key="badge"
              initial={{ opacity: 0, scale: 0.4, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ delay: 0.45, type: "spring", stiffness: 380, damping: 16 }}
              className="absolute left-1/2 top-[14%] -translate-x-1/2 lg:left-[66%] lg:top-[20%]"
            >
              <CheckedInBadge />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step indicator */}
        <div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-3 sm:flex lg:right-8">
          {STEPS.map((s, i) => (
            <span
              key={s.n}
              className={`block w-1.5 rounded-full transition-all duration-500 ${
                step === i + 1 ? "h-10 bg-gradient-to-b from-neon-pink to-neon-cyan" : "h-3 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </>
  );
}

/** Reduced-motion version of the story: the same three steps as plain cards. */
export function StaticStory() {
  return (
    <section aria-labelledby="story-heading" className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 id="story-heading" className="text-center font-display text-[28px] font-bold text-white sm:text-[40px]">
        From search to the front gate
      </h2>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.n} className="glass flex flex-col gap-6 rounded-3xl p-6">
            <div>
              <StepText index={i} />
            </div>
            {i === 1 && <CheckoutCard compact />}
            {i === 2 && (
              <div>
                <CheckedInBadge />
              </div>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
