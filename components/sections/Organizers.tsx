"use client";

import { useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, IndianRupee, LayoutDashboard, QrCode, ScanLine, Ticket, TrendingUp, Wallet } from "lucide-react";
import { dashboard } from "@/lib/data";
import { formatCompact, formatINR, formatNumber } from "@/lib/format";
import { useInView } from "@/lib/hooks";
import { useApp } from "@/components/ui/AppProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

const BENEFITS = [
  { icon: CalendarPlus, title: "Create events in minutes", body: "Add a banner, dates, venue and ticket tiers from one form. Publish when you're ready." },
  { icon: Wallet, title: "Sell tickets with UPI and cards", body: "Buyers pay the way they already do. Payouts land in your bank account." },
  { icon: ScanLine, title: "QR check-in app", body: "Turn any phone into a scanner. Duplicate and fake tickets are flagged instantly." },
  { icon: LayoutDashboard, title: "Live sales dashboard", body: "Watch sales, revenue and check-ins update in real time, by tier and by day." },
];

function SalesChart() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, rootMargin: "0px 0px -10% 0px" });
  const W = 320;
  const H = 120;
  const pad = 6;

  const { line, area, last } = useMemo(() => {
    const data = dashboard.sales;
    const max = Math.max(...data) * 1.1;
    const pts = data.map((v, i) => [pad + (i / (data.length - 1)) * (W - pad * 2), H - pad - (v / max) * (H - pad * 2)] as const);
    const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const area = `${line} L${W - pad},${H} L${pad},${H} Z`;
    return { line, area, last: pts[pts.length - 1] };
  }, []);

  const growth = Math.round(((dashboard.sales.at(-1)! - dashboard.sales[0]) / dashboard.sales[0]) * 100);

  return (
    <figure className="mt-6">
      <figcaption className="flex items-center justify-between text-sm">
        <span className="font-semibold text-white">Weekly ticket sales</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" /> +{growth}%
        </span>
      </figcaption>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className="mt-3 h-32 w-full overflow-visible"
        role="img"
        aria-label={`Line chart of weekly ticket sales over 12 weeks, rising from ${dashboard.sales[0]} to ${dashboard.sales.at(-1)} tickets a week (demo data).`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="sales-line" x1="0" x2="1">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="55%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="sales-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#EC4899" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((f) => (
          <line key={f} x1="0" x2={W} y1={H * f} y2={H * f} stroke="rgba(255,255,255,0.07)" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        ))}
        <motion.path d={area} fill="url(#sales-fill)" initial={{ opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 1, delay: 0.6 }} />
        <motion.path
          d={line}
          fill="none"
          stroke="url(#sales-line)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: inView ? 1 : 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 0 6px rgba(236,72,153,0.7))" }}
        />
        <motion.circle
          cx={last[0]}
          cy={last[1]}
          r="4"
          fill="#22D3EE"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ delay: 1.5 }}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-2 flex justify-between text-xs text-white/50" aria-hidden="true">
        <span>{dashboard.salesLabels[0]}</span>
        <span>{dashboard.salesLabels[5]}</span>
        <span>{dashboard.salesLabels.at(-1)}</span>
      </div>
    </figure>
  );
}

function Dashboard() {
  const checkRate = Math.round((dashboard.checkIns / dashboard.ticketsSold) * 100);
  const kpis = [
    { label: "Tickets sold", icon: Ticket, value: dashboard.ticketsSold, format: (n: number) => formatNumber(Math.round(n)), color: "text-neon-pink" },
    { label: "Revenue", icon: IndianRupee, value: dashboard.revenue, format: (n: number) => `₹${formatCompact(n)}`, color: "text-neon-cyan" },
    { label: "Check-ins", icon: QrCode, value: dashboard.checkIns, format: (n: number) => formatNumber(Math.round(n)), color: "text-violet-300" },
  ];
  return (
    <div className="glass-strong relative rounded-[2rem] p-5 sm:p-7">
      <div aria-hidden="true" className="absolute -inset-px -z-10 rounded-[2rem] bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-cyan/15 blur-2xl" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/55">Organizer dashboard</p>
          <p className="mt-1 font-display text-xl font-bold text-white">{dashboard.eventName}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/80">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live · demo data
        </span>
      </div>

      <dl className="mt-6 grid grid-cols-3 gap-3">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
            <dt className="flex items-center gap-1.5 text-xs font-medium text-white/60">
              <k.icon className={`h-3.5 w-3.5 ${k.color}`} aria-hidden="true" />
              {k.label}
            </dt>
            <dd className="mt-2 font-display text-xl font-bold text-white sm:text-[28px]">
              <CountUp value={k.value} format={k.format} />
            </dd>
          </div>
        ))}
      </dl>

      <SalesChart />

      <div className="mt-6">
        <div className="flex justify-between text-xs text-white/65">
          <span>Gate check-in rate</span>
          <span className="font-semibold text-white">{checkRate}%</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan"
            initial={{ width: 0 }}
            whileInView={{ width: `${checkRate}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
        </div>
        <p className="sr-only">Revenue so far: {formatINR(dashboard.revenue)}.</p>
      </div>
    </div>
  );
}

export default function Organizers() {
  const { notify } = useApp();
  return (
    <section id="organizers" aria-labelledby="organizers-heading" className="relative scroll-mt-16 py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 h-[30rem] bg-[radial-gradient(ellipse_at_left,rgba(124,58,237,0.22),transparent_60%)]" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="order-2 lg:order-1">
          <Dashboard />
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading
            id="organizers-heading"
            align="left"
            eyebrow="For organizers"
            title="Run the whole night from one screen"
            accent="one screen"
            description="Sell out your gig, fest or workshop without juggling spreadsheets, payment links and paper lists."
          />
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.08} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5">
                  <b.icon className="h-5 w-5 text-neon-cyan" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-white">{b.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/65">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
          <Button size="lg" variant="light" className="mt-10" onClick={() => notify("This is a demo: organizer sign-up isn't live yet.")}>
            Start hosting – it&apos;s free
          </Button>
        </div>
      </div>
    </section>
  );
}
