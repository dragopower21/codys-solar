"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";

const POINTS = [
  {
    title: "A+ BBB rating",
    text: "Verified by the Better Business Bureau for quality and trust.",
  },
  {
    title: "10+ years in business",
    text: "Thousands of systems installed and still going strong.",
  },
  {
    title: "In-house installation",
    text: "No subcontractors — our own trained crews handle every job.",
  },
  {
    title: "Lifetime support",
    text: "Questions after install? We're a phone call away, always.",
  },
];

export default function TrustSplitVideo() {
  const { open } = useQuoteModal();

  return (
    <section id="trust" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Photograph */}
          <div className="relative aspect-[3/2] rounded-lg overflow-hidden order-last lg:order-first">
            <Image
              src="/images/team.webp"
              alt="The Cody's Solar installation team in front of a completed home"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Copy */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-foreground mb-5">
              A team you can trust
            </h2>
            <p className="text-muted-foreground text-lg mb-9 leading-relaxed max-w-md">
              We&rsquo;re not a faceless corporation — we&rsquo;re a team of
              solar enthusiasts who care about doing great work in your
              neighborhood.
            </p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 mb-9">
              {POINTS.map((p) => (
                <div key={p.title}>
                  <h4 className="font-semibold text-foreground text-sm mb-1">
                    {p.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.text}
                  </p>
                </div>
              ))}
            </div>
            <Button
              onClick={open}
              className="bg-primary text-primary-foreground hover:bg-brand-dark rounded-full font-medium px-7 h-11"
            >
              See If You Qualify
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
