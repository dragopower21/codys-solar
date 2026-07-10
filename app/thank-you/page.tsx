"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Phone, ArrowLeft } from "lucide-react";

const PHONE = process.env.NEXT_PUBLIC_PHONE || "1-800-555-0199";

export default function ThankYouPage() {
  return (
    <div className="bg-muted min-h-screen flex items-center justify-center">
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm border border-border p-8 sm:p-10">
          <CheckCircle2 className="size-16 text-green-500 mx-auto mb-6" />
          <h1 className="font-display text-2xl sm:text-3xl text-foreground mb-3">
            Thank You!
          </h1>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Your solar quote request has been received. One of our energy
            advisors will review your information and reach out within 24 hours
            to discuss your custom system design and savings projection.
          </p>

          <div className="bg-muted rounded-xl p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-2">
              Want to talk sooner?
            </p>
            <a
              href={`tel:${PHONE.replace(/\D/g, "")}`}
              className="inline-flex items-center gap-2 text-primary font-semibold text-lg hover:text-brand-light transition-colors"
            >
              <Phone className="size-5" />
              {PHONE}
            </a>
          </div>

          <h3 className="font-semibold text-foreground mb-3 text-sm">
            What happens next:
          </h3>
          <ol className="text-sm text-muted-foreground text-left space-y-2 mb-6">
            <li className="flex gap-2">
              <span className="font-bold text-primary">1.</span>
              We review your home details and design a preliminary system.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">2.</span>
              An energy advisor calls to walk through your quote and answer
              questions.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">3.</span>
              If you choose to proceed, we handle permits, scheduling, and
              installation.
            </li>
          </ol>

          <Button asChild variant="outline" className="w-full">
            <Link href="/">
              <ArrowLeft className="size-4 mr-1" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
