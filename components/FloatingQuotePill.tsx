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
      className="hidden lg:flex fixed bottom-6 right-6 z-50 items-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-full shadow-lg hover:bg-brand-dark hover:shadow-xl transition-all font-medium text-sm"
      aria-label="Get a quote"
    >
      <MessageSquare className="size-4" />
      Get a Quote
    </button>
  );
}
