"use client";

import { useState, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type Category = "All" | "Savings" | "Service" | "Installation";

interface Testimonial {
  name: string;
  location: string;
  rating: number;
  category: Category;
  text: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    location: "Austin, TX",
    rating: 5,
    category: "Savings",
    text: "Our electric bill went from $210 to $35 in the first full month. The team at Cody's Solar walked us through every detail before we signed anything. No pressure, just facts.",
  },
  {
    name: "James & Linda K.",
    location: "Phoenix, AZ",
    rating: 5,
    category: "Installation",
    text: "Installation was done in a single day. The crew was professional, cleaned up after themselves, and even showed us how to monitor our system. Really impressed.",
  },
  {
    name: "David R.",
    location: "Orlando, FL",
    rating: 5,
    category: "Service",
    text: "I had questions six months after install and got a real person on the phone within minutes. That kind of follow-up is rare these days. Highly recommend.",
  },
  {
    name: "Maria G.",
    location: "Denver, CO",
    rating: 5,
    category: "Savings",
    text: "We were skeptical about the savings projections, but Cody's Solar actually underestimated — we're saving even more than they predicted. Wish we'd done this years ago.",
  },
  {
    name: "Tom W.",
    location: "Sacramento, CA",
    rating: 5,
    category: "Service",
    text: "From the first consultation to the final inspection, everything was handled smoothly. They took care of permits, utility paperwork, everything. Made it truly effortless.",
  },
  {
    name: "Priya S.",
    location: "Charlotte, NC",
    rating: 5,
    category: "Installation",
    text: "Our roof had a tricky angle and partial shading. Cody's Solar designed a system that works around both issues. Production is right where they said it would be.",
  },
];

const CATEGORIES: Category[] = ["All", "Savings", "Service", "Installation"];

export default function Testimonials() {
  const [category, setCategory] = useState<Category>("All");
  const [index, setIndex] = useState(0);

  const filtered =
    category === "All"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((t) => t.category === category);

  const prev = useCallback(() => {
    setIndex((i) => (i === 0 ? filtered.length - 1 : i - 1));
  }, [filtered.length]);

  const next = useCallback(() => {
    setIndex((i) => (i >= filtered.length - 1 ? 0 : i + 1));
  }, [filtered.length]);

  // Reset index when category changes
  function handleCategory(cat: Category) {
    setCategory(cat);
    setIndex(0);
  }

  // Show up to 3 cards for desktop, 1 for mobile
  const visibleCount = 3;
  const visible = [];
  for (let i = 0; i < Math.min(visibleCount, filtered.length); i++) {
    visible.push(filtered[(index + i) % filtered.length]);
  }

  return (
    <section id="testimonials" className="py-16 md:py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Real stories from real homeowners who made the switch.
          </p>
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                category === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-white text-foreground border border-border hover:bg-secondary"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="relative">
          <div className="grid md:grid-cols-3 gap-6">
            {visible.map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className={cn(
                  "rounded-2xl bg-white p-6 shadow-sm border border-border",
                  i > 0 && "hidden md:block"
                )}
              >
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star
                      key={s}
                      className="size-4 fill-cta text-cta"
                    />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-4">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Nav buttons */}
          {filtered.length > 1 && (
            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-border bg-white flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="size-5" />
              </button>
              <div className="flex gap-1.5">
                {filtered.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-colors",
                      i === index ? "bg-primary" : "bg-border"
                    )}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full border border-border bg-white flex items-center justify-center hover:bg-muted transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
