"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Drama, GraduationCap, Guitar, Laptop, Mic, Trophy } from "lucide-react";
import { categories } from "@/lib/data";
import { formatNumber } from "@/lib/format";
import { scrollToId } from "@/lib/scroll";
import { CATEGORY_STYLE } from "@/lib/categories";
import { useInView, useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import type { CategoryItem } from "@/lib/types";
import { useApp } from "@/components/ui/AppProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

// Static stand-ins on phones (no WebGL there) and before the 3D icons load.
const FLAT_ICON = { mic: Mic, laptop: Laptop, trophy: Trophy, mask: Drama, guitar: Guitar, cap: GraduationCap };

const CategoriesCanvas = dynamic(() => import("@/components/three/CategoriesCanvas"), { ssr: false });
const CategoryIconView = dynamic(() => import("@/components/three/CategoryIconView"), { ssr: false });

function CategoryCard({ item, index, show3D, animate }: { item: CategoryItem; index: number; show3D: boolean; animate: boolean }) {
  const { setFilter, setQuery } = useApp();
  const [hovered, setHovered] = useState(false);
  const style = CATEGORY_STYLE[item.name];

  // Applies the filter, then scrolls to the events rail.
  const pick = () => {
    setQuery(null);
    setFilter(item.name);
    scrollToId("events");
  };

  return (
    <Reveal as="li" delay={index * 0.05}>
      <button
        type="button"
        onClick={pick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={`group relative flex h-36 w-full overflow-hidden rounded-3xl bg-gradient-to-br ${style.tile} p-5 text-left ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98] sm:h-40`}
        aria-label={`${item.label}: ${item.blurb} Show ${item.name} events`}
      >
        {/* 3D icon as a large background element */}
        <span className="absolute -right-4 top-1/2 block h-40 w-40 -translate-y-1/2 sm:h-44 sm:w-44" aria-hidden="true">
          {show3D ? (
            <CategoryIconView icon={item.icon} animate={animate} hovered={hovered} />
          ) : (
            (() => {
              const Icon = FLAT_ICON[item.icon];
              return <Icon className="absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] rotate-[-12deg] text-white/35" strokeWidth={1.25} />;
            })()
          )}
        </span>
        <span className="relative flex max-w-[62%] flex-col">
          <span className="font-display text-xl font-bold text-white">{item.label}</span>
          <span className="mt-1 text-sm leading-snug text-white/85">{item.blurb}</span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-xs font-semibold uppercase tracking-wider text-white">
            {formatNumber(item.count)} events
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </span>
      </button>
    </Reveal>
  );
}

export default function Categories() {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { rootMargin: "300px 0px" });
  const reduce = usePrefersReducedMotion();
  const small = useMediaQuery("(max-width: 767px)");
  // Mount the shared icon canvas the first time the section comes near, then just pause it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (near && !small) setMounted(true);
  }, [near, small]);

  return (
    <section id="categories" ref={ref} aria-labelledby="categories-heading" className="relative scroll-mt-16 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="categories-heading"
          eyebrow="Categories"
          title="Pick your kind of night"
          accent="night"
          description="From stadium gigs to Sunday pottery. Tap a category to see its events."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <CategoryCard key={c.name} item={c} index={i} show3D={mounted} animate={!reduce} />
          ))}
        </ul>
        <p className="mt-4 text-center text-xs text-white/50">Event counts are demo numbers.</p>
      </div>
      {mounted && <CategoriesCanvas active={near} />}
    </section>
  );
}
