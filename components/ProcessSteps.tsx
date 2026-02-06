"use client";

import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { ClipboardCheck, Ruler, Wrench } from "lucide-react";

const STEPS = [
  {
    icon: ClipboardCheck,
    step: 1,
    title: "Free Consultation",
    description:
      "Tell us about your home and energy needs. We'll review your roof, shading, and utility bill to design a system that actually fits.",
    color: "from-primary/10 to-secondary",
  },
  {
    icon: Ruler,
    step: 2,
    title: "Custom Design & Proposal",
    description:
      "You'll receive a detailed plan with expected production, savings projections, financing options, and a clear timeline — no obligations.",
    color: "from-cta/10 to-cta/5",
  },
  {
    icon: Wrench,
    step: 3,
    title: "Professional Installation",
    description:
      "Our NABCEP-certified crews handle everything: permits, installation, inspection, and utility interconnection. Most installs are done in one day.",
    color: "from-brand-light/10 to-primary/5",
  },
];

export default function ProcessSteps() {
  const { open } = useQuoteModal();

  return (
    <section id="how-it-works" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Three Simple Steps to Solar
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We&rsquo;ve streamlined the process so you can go from curious to
            powered by the sun as quickly as possible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl overflow-hidden border border-border shadow-sm"
            >
              {/* Image placeholder */}
              <div
                className={`aspect-[3/2] bg-gradient-to-br ${s.color} flex items-center justify-center`}
              >
                <s.icon className="size-12 text-primary/60" />
              </div>
              <div className="p-6">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-cta text-cta-foreground text-sm font-bold mb-3">
                  {s.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            onClick={open}
            className="bg-cta text-cta-foreground hover:bg-cta/90 font-semibold px-8 h-12 text-base"
          >
            Start Your Free Quote
          </Button>
        </div>
      </div>
    </section>
  );
}
