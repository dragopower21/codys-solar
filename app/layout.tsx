import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { QuoteModalProvider } from "@/components/QuoteModal";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyMobileBar from "@/components/StickyMobileBar";
import FloatingQuotePill from "@/components/FloatingQuotePill";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: {
    default: "Cody's Solar — Affordable Solar for Your Home",
    template: "%s | Cody's Solar",
  },
  description:
    "Cody's Solar makes going solar simple. Custom-designed systems, expert installation, 25-year warranty, and real savings from day one. Get your free quote today.",
  keywords: [
    "solar panels",
    "residential solar",
    "solar installation",
    "solar energy",
    "home solar",
    "solar quote",
    "solar savings",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://codyssolar.com",
    siteName: "Cody's Solar",
    title: "Cody's Solar — Affordable Solar for Your Home",
    description:
      "Custom-designed solar systems, expert installation, and real savings. Get your free quote today.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cody's Solar — Affordable Solar for Your Home",
    description:
      "Custom-designed solar systems, expert installation, and real savings. Get your free quote today.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Cody's Solar",
    description:
      "Residential solar panel installation, design, and maintenance.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://codyssolar.com",
    telephone: process.env.NEXT_PUBLIC_PHONE || "+18005550199",
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    priceRange: "$$",
    image:
      (process.env.NEXT_PUBLIC_SITE_URL || "https://codyssolar.com") +
      "/og-image.png",
    sameAs: [],
  };

  return (
    <html lang="en" className={`${geist.variable} ${fraunces.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <QuoteModalProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <StickyMobileBar />
          <FloatingQuotePill />
          <Toaster position="top-center" />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
