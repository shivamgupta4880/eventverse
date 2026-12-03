import type { Metadata, Viewport } from "next";
import "./planner.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eventverse.ssglobalai.com";
const title = "EventVerse Event Planner";
const description =
  "Plan any event in India: weddings, birthdays, corporate conferences, concerts, fests and pujas. Vendors, packages, invites, tickets, QR passes and budgets in one planner.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "EventVerse",
  keywords: ["event planner India", "wedding planner", "event vendors", "banquet hall", "QR gate pass", "event budget"],
  openGraph: { title, description, type: "website", siteName: "EventVerse", locale: "en_IN" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#22040b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Jost:wght@400;500;600&family=Tiro+Devanagari+Hindi&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
