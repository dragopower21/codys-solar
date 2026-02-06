"use client";

import { Phone, Mail, Search } from "lucide-react";
import Link from "next/link";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

export default function TopBar() {
  return (
    <div className="hidden md:block bg-primary text-primary-foreground text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
        {/* Left */}
        <div className="flex items-center gap-4">
          <a
            href={`tel:${PHONE.replace(/\D/g, "")}`}
            className="flex items-center gap-1.5 hover:text-cta transition-colors"
          >
            <Phone className="size-3.5" />
            {PHONE}
          </a>
          <Link
            href="/#faq"
            className="flex items-center gap-1.5 hover:text-cta transition-colors"
          >
            <Mail className="size-3.5" />
            Contact
          </Link>
        </div>
        {/* Right */}
        <div className="flex items-center gap-4">
          <Link
            href="/#how-it-works"
            className="hover:text-cta transition-colors"
          >
            How It Works
          </Link>
          <Link href="/#faq" className="hover:text-cta transition-colors">
            FAQ
          </Link>
          <Link
            href="/#resources"
            className="hover:text-cta transition-colors"
          >
            Resources
          </Link>
          <button
            className="hover:text-cta transition-colors"
            aria-label="Search"
          >
            <Search className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
