"use client";

import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { ArrowRight, Smartphone } from "lucide-react";

export default function FinalCTA() {
  const { open } = useQuoteModal();

  return (
    <section className="py-16 md:py-20 bg-gradient-to-r from-primary via-brand-dark to-primary relative overflow-hidden">
      {/* Decorative blurs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-light/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cta/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              Ready to Start Saving
              <br />
              with Solar?
            </h2>
            <p className="mt-4 text-white/80 text-lg max-w-md leading-relaxed">
              Get a personalized quote in minutes. Our energy advisors will
              design a system tailored to your home, your budget, and your
              goals &mdash; completely free, no obligation.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button
                onClick={open}
                className="bg-cta text-cta-foreground hover:bg-cta/90 font-semibold h-12 px-8 text-base"
              >
                Get Your Free Quote <ArrowRight className="ml-1 size-4" />
              </Button>
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 h-12 px-8 text-base"
                asChild
              >
                <a href={`tel:${(process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199").replace(/\D/g, "")}`}>
                  Call Us Now
                </a>
              </Button>
            </div>
          </div>

          {/* Phone mockup placeholder */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              <div className="w-56 h-[440px] rounded-[2rem] bg-white/10 backdrop-blur-sm border border-white/20 p-3 shadow-2xl">
                <div className="w-full h-full rounded-[1.4rem] bg-gradient-to-b from-white/5 to-white/10 flex flex-col items-center justify-center gap-4">
                  <Smartphone className="size-12 text-white/40" />
                  <div className="text-center space-y-1">
                    <p className="text-white/60 text-sm font-medium">
                      Cody&rsquo;s Solar
                    </p>
                    <p className="text-white/40 text-xs">
                      Monitor your savings
                    </p>
                  </div>
                  {/* Fake data bars */}
                  <div className="flex items-end gap-1.5 mt-4">
                    {[40, 65, 55, 80, 70, 90, 75].map((h, i) => (
                      <div
                        key={i}
                        className="w-4 rounded-t bg-cta/60"
                        style={{ height: `${h}px` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-8 bg-cta/10 rounded-full blur-3xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
