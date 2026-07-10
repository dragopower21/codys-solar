"use client";

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

export default function StickyMobileBar() {
  const { open } = useQuoteModal();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-sm border-t border-border">
      <div className="flex gap-2 p-3 max-w-lg mx-auto">
        <Button
          onClick={() => {
            trackEvent("click_nav_quote");
            open();
          }}
          className="flex-1 bg-cta text-cta-foreground hover:bg-cta/90 font-semibold h-11 rounded-full"
        >
          Get a Quote
        </Button>
        <a
          href={`tel:${PHONE.replace(/\D/g, "")}`}
          className="flex items-center justify-center gap-2 px-5 h-11 bg-primary text-primary-foreground rounded-full font-medium hover:bg-brand-dark transition-colors"
        >
          <Phone className="size-4" />
          Call
        </a>
      </div>
    </div>
  );
}
