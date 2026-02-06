"use client";

import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { Play, Award, Clock, Wrench, HeadphonesIcon } from "lucide-react";

const TRUST_ITEMS = [
  {
    icon: Award,
    title: "A+ BBB Rating",
    text: "Verified by the Better Business Bureau for quality and trust.",
  },
  {
    icon: Clock,
    title: "10+ Years in Business",
    text: "Thousands of systems installed and still going strong.",
  },
  {
    icon: Wrench,
    title: "In-House Installation",
    text: "No subcontractors — our own trained crews handle every job.",
  },
  {
    icon: HeadphonesIcon,
    title: "Lifetime Support",
    text: "Questions after install? We're a phone call away, always.",
  },
];

export default function TrustSplitVideo() {
  const { open } = useQuoteModal();

  return (
    <section id="trust" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Video thumbnail */}
          <div className="relative group cursor-pointer">
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary to-brand-dark flex items-center justify-center overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
              <div className="relative w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play className="size-7 text-primary ml-1" />
              </div>
              <p className="absolute bottom-4 left-4 text-white/80 text-sm font-medium">
                Watch: How Cody&rsquo;s Solar works
              </p>
            </div>
          </div>

          {/* Right: Trust bullets */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              A Team You Can Trust
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              We&rsquo;re not a faceless corporation — we&rsquo;re a team of
              solar enthusiasts who care about doing great work in your
              neighborhood.
            </p>
            <div className="space-y-5 mb-8">
              {TRUST_ITEMS.map((item) => (
                <div key={item.title} className="flex gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                    <item.icon className="size-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">
                      {item.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              onClick={open}
              className="bg-cta text-cta-foreground hover:bg-cta/90 font-semibold"
            >
              See If You Qualify
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
