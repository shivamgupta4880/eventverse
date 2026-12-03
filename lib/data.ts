import raw from "@/data/events.json";
import type { CategoryItem, EventItem, HeroTicket } from "./types";

export const events = raw.events as EventItem[];
export const categories = raw.categories as CategoryItem[];
export const heroTickets = raw.heroTickets as HeroTicket[];
export const dashboard = raw.dashboard;
export const stats = raw.stats;
export const testimonials = raw.testimonials;
export const faq = raw.faq;
export const pricing = raw.pricing;

export const cities = Array.from(new Set(events.map((e) => e.city))).sort();
