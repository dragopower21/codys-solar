"use client";

import { useEffect } from "react";
import QuoteFormWizard from "@/components/QuoteFormWizard";
import { trackEvent } from "@/lib/analytics";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Shield, Clock, Phone, CheckCircle2 } from "lucide-react";

const TRUST = [
  { icon: Shield, text: "25-Year Warranty" },
  { icon: Clock, text: "Quote in Under 5 Minutes" },
  { icon: Phone, text: "Speak with a Real Person" },
  { icon: CheckCircle2, text: "No Obligation, Ever" },
];

const MINI_FAQ = [
  {
    q: "Is the quote really free?",
    a: "Absolutely. There's no cost and no obligation. We'll give you a custom system design, savings projection, and pricing — you decide if it makes sense.",
  },
  {
    q: "What information do I need?",
    a: "Just your basic contact info, address, and a rough idea of your electric bill. We'll handle the rest during a follow-up call.",
  },
  {
    q: "How soon will someone contact me?",
    a: "Most homeowners hear from us within 24 hours. If you need a faster response, call us directly.",
  },
];

export default function GetQuotePage() {
  useEffect(() => {
    trackEvent("start_quote");
  }, []);

  return (
    <div className="bg-muted min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-sm border border-border p-6 sm:p-8">
              <h1 className="font-display text-2xl sm:text-3xl text-foreground mb-2">
                Get Your Free Solar Quote
              </h1>
              <p className="text-muted-foreground mb-8">
                Fill out the form below and we&rsquo;ll design a custom solar
                system for your home.
              </p>
              <QuoteFormWizard />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-8">
            {/* Trust bullets */}
            <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">
                Why Cody&rsquo;s Solar?
              </h3>
              <div className="space-y-3">
                {TRUST.map((t) => (
                  <div
                    key={t.text}
                    className="flex items-center gap-3 text-sm"
                  >
                    <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                      <t.icon className="size-4 text-primary" />
                    </div>
                    <span className="text-foreground">{t.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini FAQ */}
            <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
              <h3 className="font-semibold text-foreground mb-4">
                Quick Questions
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {MINI_FAQ.map((faq, i) => (
                  <AccordionItem key={i} value={`mini-${i}`}>
                    <AccordionTrigger className="text-sm text-left text-foreground hover:text-primary">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Phone CTA */}
            <div className="bg-primary rounded-2xl p-6 text-center">
              <p className="text-primary-foreground/80 text-sm mb-2">
                Prefer to talk to someone?
              </p>
              <a
                href={`tel:${(process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199").replace(/\D/g, "")}`}
                className="inline-flex items-center gap-2 text-white font-semibold text-lg hover:text-cta transition-colors"
              >
                <Phone className="size-5" />
                {process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
