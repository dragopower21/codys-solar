"use client";

import Link from "next/link";
import { Sun } from "lucide-react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

const LINKS = [
  { label: "Why Solar", href: "/#why-solar" },
  { label: "Our Process", href: "/#how-it-works" },
  { label: "Reviews", href: "/#testimonials" },
  { label: "Resources", href: "/#resources" },
  { label: "FAQ", href: "/#faq" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white pb-24 lg:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Statement wordmark */}
        <div className="flex items-center gap-3 mb-6">
          <Sun className="size-7 text-cta" strokeWidth={2.25} />
          <span className="font-display text-3xl sm:text-4xl">
            Cody&rsquo;s Solar
          </span>
        </div>
        <p className="text-white/60 max-w-md leading-relaxed mb-10">
          Your local solar experts. We design, install, and maintain
          residential solar systems that save you money and protect the
          planet.
        </p>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 border-t border-white/10 pt-8">
          <nav className="flex flex-wrap gap-x-7 gap-y-3">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm text-white/70 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="text-sm text-white/70 space-y-1 md:text-right">
            <p>
              <a
                href={`tel:${PHONE.replace(/\D/g, "")}`}
                className="hover:text-white transition-colors"
              >
                {PHONE}
              </a>
            </p>
            <p>
              <a
                href="mailto:hello@codyssolar.com"
                className="hover:text-white transition-colors"
              >
                hello@codyssolar.com
              </a>
            </p>
          </div>
        </div>

        <p className="mt-10 text-xs text-white/40">
          &copy; {new Date().getFullYear()} Cody&rsquo;s Solar. All rights
          reserved. Serving homeowners nationwide · Licensed &amp; insured.
        </p>
      </div>
    </footer>
  );
}
