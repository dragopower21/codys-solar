"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { trackEvent } from "@/lib/analytics";
import { Menu, X, ChevronDown, Sun } from "lucide-react";

const NAV_ITEMS = [
  { label: "Why Solar", href: "/#why-solar" },
  {
    label: "Our Process",
    href: "/#how-it-works",
    children: [
      { label: "How It Works", href: "/#how-it-works" },
      { label: "Our Guarantee", href: "/#trust" },
    ],
  },
  { label: "Testimonials", href: "/#testimonials" },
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
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-cta rounded-lg p-1.5">
            <Sun className="size-5 text-cta-foreground" />
          </div>
          <span className="text-lg font-bold text-primary">
            Cody&rsquo;s Solar
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="relative group">
              <Link
                href={item.href}
                className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md"
              >
                {item.label}
                {item.children && <ChevronDown className="size-3.5" />}
              </Link>
              {item.children && (
                <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-white rounded-lg shadow-lg border border-border py-1 min-w-[180px]">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA */}
        <Button
          onClick={handleCTA}
          className="hidden lg:inline-flex bg-cta text-cta-foreground hover:bg-cta/90 font-semibold px-6"
        >
          Get a Quote
        </Button>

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
        <div className="lg:hidden border-t border-border bg-white">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                >
                  {item.label}
                </Link>
                {item.children?.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    onClick={() => setMobileOpen(false)}
                    className="block pl-8 pr-3 py-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ))}
            <div className="pt-2">
              <Button
                onClick={() => {
                  setMobileOpen(false);
                  handleCTA();
                }}
                className="w-full bg-cta text-cta-foreground hover:bg-cta/90 font-semibold"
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
