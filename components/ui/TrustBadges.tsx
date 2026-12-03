import { BadgeIndianRupee, CreditCard, Lock, ShieldCheck, Smartphone } from "lucide-react";

/**
 * Generic, unbranded payment and trust marks. Method names are plain text;
 * no third-party logos are drawn.
 */
const METHODS = [
  { icon: Smartphone, label: "UPI" },
  { icon: BadgeIndianRupee, label: "RuPay" },
  { icon: CreditCard, label: "Visa" },
  { icon: CreditCard, label: "Mastercard" },
];

export default function TrustBadges({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "text-xs" : "text-sm"}`}>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-200">
        <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Secure checkout
      </span>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-white/75">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" /> Full refund if the event is cancelled
      </span>
      <ul className="flex flex-wrap gap-1.5" aria-label="Accepted payment methods">
        {METHODS.map((m) => (
          <li key={m.label} className="inline-flex items-center gap-1 rounded-md border border-white/12 bg-white/[0.06] px-2 py-1 text-xs font-semibold text-white/80">
            <m.icon className="h-3.5 w-3.5 text-white/60" aria-hidden="true" />
            {m.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
