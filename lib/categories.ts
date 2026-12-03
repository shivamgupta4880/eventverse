import type { Category } from "./types";

/**
 * One colour per category, used everywhere a category appears: filter chips,
 * card badges, card hover borders and category tiles. Full class strings so
 * Tailwind can see them at build time.
 */
export const CATEGORY_STYLE: Record<
  Category,
  { hex: string; chip: string; chipActive: string; text: string; tile: string }
> = {
  Music: {
    hex: "#EC4899",
    chip: "border-pink-400/40 text-pink-200 hover:border-pink-400/70",
    chipActive: "border-pink-400 bg-pink-500 text-white",
    text: "text-pink-300",
    tile: "from-pink-600/90 to-pink-900/80",
  },
  Tech: {
    hex: "#22D3EE",
    chip: "border-cyan-400/40 text-cyan-200 hover:border-cyan-400/70",
    chipActive: "border-cyan-300 bg-cyan-400 text-ink",
    text: "text-cyan-300",
    tile: "from-cyan-600/90 to-cyan-900/80",
  },
  "College Fest": {
    hex: "#F59E0B",
    chip: "border-amber-400/40 text-amber-200 hover:border-amber-400/70",
    chipActive: "border-amber-300 bg-amber-400 text-ink",
    text: "text-amber-300",
    tile: "from-amber-600/90 to-amber-900/80",
  },
  Workshop: {
    hex: "#10B981",
    chip: "border-emerald-400/40 text-emerald-200 hover:border-emerald-400/70",
    chipActive: "border-emerald-300 bg-emerald-400 text-ink",
    text: "text-emerald-300",
    tile: "from-emerald-600/90 to-emerald-900/80",
  },
  Comedy: {
    hex: "#8B5CF6",
    chip: "border-violet-400/40 text-violet-200 hover:border-violet-400/70",
    chipActive: "border-violet-400 bg-violet-500 text-white",
    text: "text-violet-300",
    tile: "from-violet-600/90 to-violet-900/80",
  },
  Sports: {
    hex: "#0EA5E9",
    chip: "border-sky-400/40 text-sky-200 hover:border-sky-400/70",
    chipActive: "border-sky-300 bg-sky-400 text-ink",
    text: "text-sky-300",
    tile: "from-sky-600/90 to-sky-900/80",
  },
};

/** Solid badge drawn on a banner image: dark glass with the category colour as text and dot. */
export const badgeClass = "inline-flex items-center gap-1.5 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold backdrop-blur-md";
