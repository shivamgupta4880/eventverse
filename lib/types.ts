export type Category =
  | "Music"
  | "Tech"
  | "College Fest"
  | "Workshop"
  | "Comedy"
  | "Sports";

export interface EventItem {
  id: string;
  title: string;
  category: Category;
  /** ISO date, YYYY-MM-DD */
  date: string;
  time: string;
  city: string;
  venue: string;
  banner: string;
  bannerAlt: string;
  prices: { earlyBird: number; regular: number; vip: number };
  featured: boolean;
  description: string;
  lineup: string[];
  urgency?: "Selling fast" | "Few seats left" | "Free";
}

export interface CategoryItem {
  name: Category;
  label: string;
  icon: "mic" | "laptop" | "trophy" | "mask" | "guitar" | "cap";
  blurb: string;
  count: number;
}

export interface HeroTicket {
  title: string;
  date: string;
  city: string;
  accent: string;
}

export interface SearchQuery {
  text: string;
  city: string;
  /** ISO date; events on or after this date match */
  date: string;
}
