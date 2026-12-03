import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://eventverse.example";
const title = "EventVerse: Tonight's best gigs in your city";
const description =
  "Find concerts, comedy, college fests, tech meetups and workshops across India. Pay with UPI and get your QR ticket in seconds. Product demo with sample events.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "EventVerse",
  keywords: ["event tickets India", "concert tickets", "comedy shows", "college fest", "UPI tickets", "QR ticket"],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "EventVerse",
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "EventVerse: Tonight's best gigs in your city. Ticket in 10 seconds." }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B14",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-ink font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
