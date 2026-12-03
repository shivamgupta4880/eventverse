import { ChevronDown } from "lucide-react";
import { faq } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

/** Native <details> accordion: keyboard and screen-reader friendly with no JS. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative scroll-mt-16 py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16 lg:px-8">
        <SectionHeading
          id="faq-heading"
          align="left"
          eyebrow="FAQ"
          title="Questions before you book"
          accent="book"
          description="Refunds, transfers, entry and payouts, answered."
        />
        <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-white/[0.02]">
          {faq.map((item, i) => (
            <details key={item.q} className="faq group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-base font-semibold text-white transition hover:bg-white/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neon-cyan sm:px-6">
                {item.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-white/60 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-5 pb-5 text-base leading-relaxed text-white/70 sm:px-6">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
