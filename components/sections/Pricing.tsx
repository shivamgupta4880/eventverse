import { Check, Info } from "lucide-react";
import { pricing } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="relative scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="pricing-heading"
          eyebrow="Pricing for organizers"
          title="Free to start. Pay only when you sell."
          accent="Pay only when you sell."
        />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {pricing.map((p, i) => (
            <Reveal
              as="li"
              key={p.name}
              delay={i * 0.06}
              className={`flex flex-col rounded-3xl border p-6 ${p.highlight ? "border-neon-cyan/50 bg-neon-cyan/[0.06]" : "border-white/10 bg-white/[0.02]"}`}
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white/60">{p.name}</h3>
              <p className="mt-3 font-display text-[40px] font-bold leading-none text-white">{p.price}</p>
              <p className="mt-2 text-sm text-white/65">{p.note}</p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-white/80">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-neon-cyan" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
        <p className="mt-5 flex items-center justify-center gap-2 text-xs text-white/55">
          <Info className="h-3.5 w-3.5" aria-hidden="true" /> Illustrative pricing for this demo. GST is charged at the applicable rate.
        </p>
      </div>
    </section>
  );
}
