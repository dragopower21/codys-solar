"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, Phone } from "lucide-react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

export default function Hero() {
  const { open } = useQuoteModal();

  function handleHeroStart() {
    trackEvent("start_quote");
    open();
  }

  return (
    <section className="relative min-h-[620px] md:min-h-[680px] flex items-end overflow-hidden">
      {/* Photograph */}
      <Image
        src="/images/hero.webp"
        alt="A craftsman-style home with rooftop solar panels at golden hour"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Scrim for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/35 to-brand-dark/10" />

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 md:pb-20 pt-40">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-white/80 mb-4">
            Trusted by 2,000+ homeowners
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] text-white leading-[1.08]">
            Honest solar,
            <br />
            done right.
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-xl leading-relaxed">
            Custom-designed systems, expert installation, and real savings
            from day one. No gimmicks, no pressure.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleHeroStart}
              className="h-12 bg-cta text-cta-foreground hover:bg-cta/90 font-semibold px-7 rounded-full text-base"
            >
              Get My Free Quote <ArrowRight className="ml-1 size-4" />
            </Button>
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-white/40 text-white font-medium hover:bg-white/10 transition-colors text-base"
            >
              <Phone className="size-4" />
              {PHONE}
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 text-white/70 text-sm">
            <span>25-year warranty</span>
            <span className="hidden sm:inline text-white/30">·</span>
            <span>Licensed &amp; insured</span>
            <span className="hidden sm:inline text-white/30">·</span>
            <span>NABCEP-certified crews</span>
          </div>
        </div>
      </div>
    </section>
  );
}
