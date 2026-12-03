"use client";

import { Info, Quote } from "lucide-react";
import { stats, testimonials } from "@/lib/data";
import { formatCompact } from "@/lib/format";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const AVATAR_GRADIENTS = ["from-neon-purple to-neon-pink", "from-neon-pink to-amber-400", "from-neon-cyan to-neon-purple"];

export default function StatsTestimonials() {
  return (
    <section aria-labelledby="stats-heading" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="stats-heading"
          eyebrow="By the numbers"
          title="Built for packed houses"
          accent="packed houses"
        />
        <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold text-amber-200">
          <Info className="h-4 w-4" aria-hidden="true" /> Demo numbers for illustration, not real platform data
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="glass rounded-3xl p-6 text-center sm:p-8">
              <dt className="text-sm font-medium text-white/65">{s.label}</dt>
              <dd className="mt-2 font-display text-[28px] font-bold text-white sm:text-[40px]">
                <CountUp value={s.value} suffix={s.suffix} format={(n) => (s.value >= 100000 ? formatCompact(n) : Math.round(n).toLocaleString("en-IN"))} />
              </dd>
            </Reveal>
          ))}
        </dl>

        <h3 className="sr-only">Testimonials (sample content)</h3>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 0.1}>
              <figure className="glass flex h-full flex-col rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-white/40" aria-hidden="true" />
                  <span className="rounded-full border border-white/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-white/60">
                    Sample testimonial
                  </span>
                </div>
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-white/85 sm:text-xl">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${AVATAR_GRADIENTS[i % 3]} font-display font-bold text-white`}
                  >
                    {t.name[0]}
                  </span>
                  <span>
                    <span className="block font-semibold text-white">{t.name}</span>
                    <span className="block text-sm text-white/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
