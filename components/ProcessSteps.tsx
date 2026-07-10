"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";

const STEPS = [
  {
    step: "1",
    title: "Free consultation",
    description:
      "Tell us about your home and energy needs. We'll review your roof, shading, and utility bill to design a system that actually fits.",
    image: "/images/consult.webp",
    alt: "A solar consultant reviewing a proposal with homeowners at their kitchen table",
  },
  {
    step: "2",
    title: "Custom design & proposal",
    description:
      "You'll receive a detailed plan with expected production, savings projections, financing options, and a clear timeline — no obligations.",
    image: "/images/design.webp",
    alt: "A designer drafting a rooftop solar layout beside a tablet",
  },
  {
    step: "3",
    title: "Professional installation",
    description:
      "Our NABCEP-certified crews handle everything: permits, installation, inspection, and utility interconnection. Most installs are done in one day.",
    image: "/images/crew.webp",
    alt: "Installers mounting a solar panel on a shingled roof",
  },
];

export default function ProcessSteps() {
  const { open } = useQuoteModal();

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-foreground">
            Three simple steps to solar
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            We&rsquo;ve streamlined the process so you can go from curious to
            powered by the sun as quickly as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8 mb-14">
          {STEPS.map((s) => (
            <div key={s.step}>
              <div className="relative aspect-[3/2] rounded-lg overflow-hidden mb-5">
                <Image
                  src={s.image}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="eyebrow mb-2">Step {s.step}</p>
              <h3 className="font-display text-xl text-foreground mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>

        <Button
          onClick={open}
          className="bg-cta text-cta-foreground hover:bg-cta/90 rounded-full font-semibold px-8 h-12 text-base"
        >
          Start Your Free Quote
        </Button>
      </div>
    </section>
  );
}
