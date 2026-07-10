"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";
import { Menu, X, Phone, Sun } from "lucide-react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

const NAV_ITEMS = [
  { label: "Why Solar", href: "/#why-solar" },
  { label: "Our Process", href: "/#how-it-works" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "Resources", href: "/#resources" },
  { label: "FAQ", href: "/#faq" },
];

export default function Navbar() {
  const { open } = useQuoteModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleCTA() {
    trackEvent("click_nav_quote");
    open();
  }

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-[4.25rem]">
        {/* Wordmark */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Sun className="size-5 text-cta" strokeWidth={2.25} />
          <span className="font-display text-xl text-foreground">
            Cody&rsquo;s Solar
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-5">
          <a
            href={`tel:${PHONE.replace(/\D/g, "")}`}
            className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
          >
            <Phone className="size-3.5 text-cta" />
            {PHONE}
          </a>
          <Button
            onClick={handleCTA}
            className="bg-primary text-primary-foreground hover:bg-brand-dark rounded-full font-medium px-6 h-10"
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-base text-foreground hover:bg-sand rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="flex items-center gap-2 px-3 py-2.5 text-base font-medium text-foreground"
            >
              <Phone className="size-4 text-cta" />
              {PHONE}
            </a>
            <div className="pt-2 pb-1">
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  handleCTA();
                }}
                className="w-full bg-primary text-primary-foreground hover:bg-brand-dark rounded-full font-medium h-11"
              >
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
