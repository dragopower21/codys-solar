"use client";

import { MessageSquare } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";

export default function FloatingQuotePill() {
  const { open } = useQuoteModal();

  return (
    <button
      onClick={() => {
        trackEvent("click_nav_quote");
        open();
      }}
      className="hidden lg:flex fixed bottom-6 right-6 z-50 items-center gap-2 bg-cta text-cta-foreground px-5 py-3 rounded-full shadow-lg hover:bg-cta/90 hover:shadow-xl transition-all font-semibold text-sm group"
      aria-label="Get a quote"
    >
      <MessageSquare className="size-4 group-hover:scale-110 transition-transform" />
      Get a Quote
    </button>
  );
}
