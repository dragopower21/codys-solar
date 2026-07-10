"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  text: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    location: "Austin, TX",
    rating: 5,
    text: "Our electric bill went from $210 to $35 in the first full month. The team at Cody's Solar walked us through every detail before we signed anything. No pressure, just facts.",
  },
  {
    name: "James & Linda K.",
    location: "Phoenix, AZ",
    rating: 5,
    text: "Installation was done in a single day. The crew was professional, cleaned up after themselves, and even showed us how to monitor our system. Really impressed.",
  },
  {
    name: "David R.",
    location: "Orlando, FL",
    rating: 5,
    text: "I had questions six months after install and got a real person on the phone within minutes. That kind of follow-up is rare these days. Highly recommend.",
  },
  {
    name: "Maria G.",
    location: "Denver, CO",
    rating: 5,
    text: "We were skeptical about the savings projections, but Cody's Solar actually underestimated — we're saving even more than they predicted. Wish we'd done this years ago.",
  },
  {
    name: "Tom W.",
    location: "Sacramento, CA",
    rating: 5,
    text: "From the first consultation to the final inspection, everything was handled smoothly. They took care of permits, utility paperwork, everything. Made it truly effortless.",
  },
  {
    name: "Priya S.",
    location: "Charlotte, NC",
    rating: 5,
    text: "Our roof had a tricky angle and partial shading. Cody's Solar designed a system that works around both issues. Production is right where they said it would be.",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i >= TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-brand-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="eyebrow !text-cta mb-8">What our customers say</p>

        <div className="flex justify-center gap-1 mb-7" aria-label={`${t.rating} out of 5 stars`}>
          {Array.from({ length: t.rating }).map((_, s) => (
            <Star key={s} className="size-4 fill-cta text-cta" />
          ))}
        </div>

        <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] leading-[1.35] text-white min-h-[10rem] sm:min-h-[9rem] flex items-center justify-center">
          <p>&ldquo;{t.text}&rdquo;</p>
        </blockquote>

        <p className="mt-7 text-white font-medium">{t.name}</p>
        <p className="text-white/60 text-sm">{t.location}</p>

        <div className="flex items-center justify-center gap-5 mt-9">
          <button
            onClick={prev}
            className="size-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={cn(
                  "size-1.5 rounded-full transition-colors",
                  i === index ? "bg-cta" : "bg-white/25"
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="size-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
