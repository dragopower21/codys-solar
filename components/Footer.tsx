"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useQuoteModal } from "@/components/QuoteModal";
import { Sun, Phone, Mail, MapPin } from "lucide-react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/#why-solar" },
      { label: "Our Process", href: "/#how-it-works" },
      { label: "Testimonials", href: "/#testimonials" },
      { label: "Careers", href: "/#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Solar ROI Basics", href: "/#resources" },
      { label: "Net Metering", href: "/#resources" },
      { label: "FAQ", href: "/#faq" },
      { label: "Blog", href: "/#resources" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/#faq" },
      { label: "Service Area", href: "/#" },
      { label: "Warranty Info", href: "/#" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
];

export default function Footer() {
  const { open } = useQuoteModal();

  return (
    <footer className="bg-primary text-primary-foreground pb-24 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand + contact */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-cta rounded-lg p-1.5">
                <Sun className="size-5 text-cta-foreground" />
              </div>
              <span className="text-xl font-bold">Cody&rsquo;s Solar</span>
            </div>
            <p className="text-primary-foreground/70 text-sm max-w-xs">
              Your local solar experts. We design, install, and maintain
              residential solar systems that save you money and protect the
              planet.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-primary-foreground/80">
                <MapPin className="size-4 shrink-0" />
                Serving homeowners nationwide
              </div>
              <a
                href={`tel:${PHONE.replace(/\D/g, "")}`}
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-cta transition-colors"
              >
                <Phone className="size-4 shrink-0" />
                {PHONE}
              </a>
              <a
                href="mailto:hello@codyssolar.com"
                className="flex items-center gap-2 text-primary-foreground/80 hover:text-cta transition-colors"
              >
                <Mail className="size-4 shrink-0" />
                hello@codyssolar.com
              </a>
            </div>

            {/* Stacked CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <Button
                onClick={open}
                className="bg-cta text-cta-foreground hover:bg-cta/90 font-semibold"
              >
                Get a Free Quote
              </Button>
              <Button
                variant="outline"
                className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <a href={`tel:${PHONE.replace(/\D/g, "")}`}>
                  <Phone className="size-4 mr-1" />
                  Call Us
                </a>
              </Button>
            </div>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-primary-foreground/70 hover:text-cta transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} Cody&rsquo;s Solar. All rights
            reserved.
          </p>
          <div className="flex gap-4">
            {["Facebook", "Instagram", "LinkedIn", "YouTube"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-primary-foreground/50 hover:text-cta transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
