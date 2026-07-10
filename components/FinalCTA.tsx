"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { ArrowRight, Phone } from "lucide-react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

export default function FinalCTA() {
  const { open } = useQuoteModal();

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Photograph */}
      <Image
        src="/images/neighborhood.webp"
        alt="Aerial view of a suburban neighborhood with solar panels on several rooftops"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-brand-dark/80" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.12]">
          Ready to start saving with solar?
        </h2>
        <p className="mt-5 text-white/80 text-lg leading-relaxed max-w-xl mx-auto">
          Get a personalized quote in minutes. Our energy advisors will design
          a system tailored to your home, your budget, and your goals —
          completely free, no obligation.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={open}
            className="bg-cta text-cta-foreground hover:bg-cta/90 rounded-full font-semibold h-12 px-8 text-base"
          >
            Get Your Free Quote <ArrowRight className="ml-1 size-4" />
          </Button>
          <a
            href={`tel:${PHONE.replace(/\D/g, "")}`}
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border border-white/40 text-white font-medium hover:bg-white/10 transition-colors text-base"
          >
            <Phone className="size-4" />
            {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}
