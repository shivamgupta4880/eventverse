# EventVerse Event Planner

The home page is now the **EventVerse Event Planner**: a wine-and-gold page for planning any event in India (shaadi, birthdays, corporate, concerts, pujas) with a 3D stage that changes per event, event types, curated packages, vendors with booking, invites/tickets with QR gate passes, and a schedule and budget planner. All data is sample data kept in the browser (`localStorage`).

Where it lives:

- `app/page.tsx` renders the static markup from `components/plannerMarkup.ts`.
- `app/planner.css` holds all of its styles; fonts (Cormorant Garamond, Jost, Tiro Devanagari Hindi) load from Google Fonts in `app/layout.tsx`.
- `components/PlannerBoot.tsx` loads `public/vendor/qrcode.min.js`, `public/vendor/three-r128.min.js` and then `public/planner.js`, which fills in the page and runs the 3D stage.

The earlier ticketing landing page (described below) is still in `components/` but no longer used by the home page.

---

# EventVerse: 3D landing and demo page

A single-page demo for **EventVerse**, an event management and ticketing platform. It shows the product off with a 3D concert stage, a scroll-driven story, an event carousel and a working (fake) checkout. There is no backend: everything comes from [`data/events.json`](data/events.json).

## Setup

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build (use this one for Lighthouse runs; dev mode is much slower):

```bash
npm run build
npm start
```

`npm run typecheck` runs the TypeScript compiler without building.

## What's on the page

1. **Hero**: 3D concert stage with floating QR tickets (desktop). Phones and reduced-motion users get a static image instead. The search bar (event / city / from-date) filters the events rail. "Explore events" scrolls down; a small link points organizers to the dashboard.
2. **Scroll story** (220vh): *Find events → Book in seconds → Scan and enter*, with a "Skip to events" link.
3. **Featured events**: snap carousel with category-coloured filter chips. Cards show a date chip, time and venue, and an urgency tag. Clicking a card opens an event detail view (lineup, venue map, tiers, Share event). When a filter leaves 1–3 events, the rail becomes a centred grid with a "More events coming soon" card.
4. **Categories**: colour-filled cards with a 3D icon in the background (a flat icon on phones). A click filters the events rail.
5. **For organizers**: mock dashboard with count-up KPIs, sales chart and check-in rate.
6. **Pricing**: illustrative organizer pricing (free events, 2% + GST, payouts in 2 working days).
7. **Stats and testimonials**: demo numbers and sample quotes, each clearly labelled.
8. **FAQ**: refunds, transfers, entry time, cancellations, organizer payouts.
9. **CTA and footer**: every link opens a section or a short info page (About, Contact, Terms, Privacy, Refund Policy). Social links, "Get the app" placeholders and trust badges.

**Checkout**: opens on the cheapest tier (it matches the card's "From" price). It has a 10-minute seat hold, a pinned total and Pay bar, and a processing state. The success screen shows a QR ticket, booking ID, *Add to calendar* (.ics), *Download ticket* (PNG) and a confetti burst. No payment is taken.

**My Tickets** (navbar): booked tickets are saved in `localStorage` and shown as ticket cards. Storage errors are caught, so the page still works without it.

**Sharing**: `#event-<id>` links open that event's details directly.

## Project structure

```
app/
  layout.tsx            fonts (Space Grotesk + Inter), metadata, skip link
  page.tsx              section order
  globals.css           Tailwind v4 theme, glass/button utilities, keyframes
components/
  three/                everything that imports three.js (lazy-loaded)
    HeroScene.tsx       hero <Canvas>: stage, lights, particles, tickets, camera
    Stage.tsx           reflective floor, platform, truss, LED bars
    Spotlights.tsx      moving volumetric spotlights
    Particles.tsx       confetti as one InstancedMesh
    Tickets.tsx         ticket choreography for hero + 3 story steps
    Ticket3D.tsx        one ticket (front/back faces + QR glow)
    ticketTexture.ts    draws ticket faces and QR codes onto canvases
    CameraRig.tsx       scroll fly-through + mouse parallax
    CategoriesCanvas.tsx  one shared canvas for all category icons (drei <View>)
    CategoryIcon3D.tsx  mic, laptop, trophy, mask, guitar, graduation cap
  sections/             one file per page section
  ui/                   Button, Modal, BookingModal, Navbar, TiltCard, CountUp, …
data/events.json        events, categories, hero tickets, dashboard, stats, testimonials
lib/                    types, formatters, hooks, scroll + shared 3D state
public/banners/         SVG event banners
```

## Editing the mock data

Everything visible comes from `data/events.json`:

- `events`: `category` must be one of `Music`, `Tech`, `College Fest`, `Workshop`, `Comedy`, `Sports`. Set `featured: true` to show an event under *All*. Prices are in rupees; a price of `0` shows as *Free*. Each event has its own `banner`, a `description`, a `lineup` and an optional `urgency` (`Selling fast`, `Few seats left`, `Free`).
- `faq`, `pricing`: the FAQ accordion and organizer pricing cards.
- Category colours live in `lib/categories.ts`.
- `heroTickets`: the four 3D tickets (title, date, city, accent colour).
- `dashboard`, `stats`, `testimonials`: the organizer dashboard, stat counters and sample quotes.

## Performance and accessibility

- The hero canvas is loaded with `next/dynamic` (`ssr: false`) after the browser goes idle, with a gradient placeholder until then. The category icons share a single canvas and load only when that section comes near the viewport.
- Device pixel ratio is capped at 1.5. Particles are a single `InstancedMesh`.
- Phones, touch devices and machines reporting ≤4 CPU cores or ≤4 GB memory get a lighter scene: 140 particles instead of 520, 3 spotlights instead of 5, no reflective floor, no shadows, no antialiasing.
- The hero render loop pauses once it scrolls out of view.
- `prefers-reduced-motion`: no Lenis smooth scroll, no camera fly-through (the story becomes three static cards), no particle or light movement, no tilt, and Framer Motion drops transform animations.
- Semantic landmarks, a skip link, alt text on banners, labelled form fields, a keyboard-trappable modal (Escape closes, focus returns to the button that opened it) and visible focus rings. Small text uses lighter tints of the accent colours to keep contrast readable on the dark background.

## Tech

Next.js (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber + drei · GSAP ScrollTrigger · Framer Motion · Lenis · lucide-react · qrcode.react (modal QR) · qrcode (QR modules for the 3D ticket textures)

All events, numbers, names and testimonials are sample content.
