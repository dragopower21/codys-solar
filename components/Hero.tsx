"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useQuoteModal } from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";
import { ArrowRight, Phone, Shield, Star, Users } from "lucide-react";
import { useState } from "react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

export default function Hero() {
  const { open } = useQuoteModal();
  const [heroEmail, setHeroEmail] = useState("");

  function handleHeroStart() {
    trackEvent("start_quote");
    open();
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-brand-dark to-primary min-h-[600px] flex items-center">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(27,111,181,0.4),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(244,180,0,0.1),transparent_50%)]" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 text-sm px-4 py-1.5 rounded-full mb-6 border border-white/10">
            <Star className="size-3.5 fill-cta text-cta" />
            Trusted by 2,000+ homeowners
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Power Your Home
            <br />
            with{" "}
            <span className="text-cta">Affordable Solar</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-white/80 max-w-xl leading-relaxed">
            Cody&rsquo;s Solar makes it simple: custom-designed systems,
            expert installation, and real savings from day one. No gimmicks,
            no pressure &mdash; just honest solar done right.
          </p>

          {/* Inline lead capture */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md">
            <Input
              type="email"
              placeholder="Enter your email to start"
              value={heroEmail}
              onChange={(e) => setHeroEmail(e.target.value)}
              className="h-12 bg-white/10 backdrop-blur-sm border-white/20 text-white placeholder:text-white/50 focus:bg-white/20"
            />
            <Button
              onClick={handleHeroStart}
              className="h-12 bg-cta text-cta-foreground hover:bg-cta/90 font-semibold px-6 shrink-0"
            >
              Get My Quote <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap items-center gap-6 text-white/60 text-sm">
            <div className="flex items-center gap-1.5">
              <Shield className="size-4" />
              25-Year Warranty
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="size-4" />
              Licensed &amp; Insured
            </div>
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="flex items-center gap-1.5 hover:text-cta transition-colors"
            >
              <Phone className="size-4" />
              {PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
