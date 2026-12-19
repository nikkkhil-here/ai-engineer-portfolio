import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";
import RouteScroll from "@/components/RouteScroll";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

const title = "Nikhil Nandakumar — AI Engineer in Training";
const description =
  "Still in training. Already shipping. A human model card for Nikhil Nandakumar — Computer Science student in Vadodara building toward applied AI, with live client work, a Flutter app and an NLP experiment in progress.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s — Nikhil Nandakumar",
  },
  description,
  keywords: [
    "Nikhil Nandakumar",
    "AI Engineer",
    "AI Engineer Portfolio",
    "Applied AI",
    "Machine Learning",
    "NLP",
    "Computer Science",
    "Vadodara",
    "Next.js",
    "Flutter",
    "Python",
  ],
  authors: [{ name: "Nikhil Nandakumar" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Nikhil Nandakumar — Human Model Card",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f3f0e7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${instrumentSans.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <noscript>
          <style>{`[data-reveal],.line-inner,.rule-draw,.term-line,.hero-line,.hero-fade,.spec-row,.scrub-word{opacity:1 !important;transform:none !important;animation:none !important;transition:none !important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest"
        >
          Skip to content
        </a>
        <RouteScroll />
        <ScrollProgress />
        <Nav />
        <PageTransition>
          <main id="main">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
