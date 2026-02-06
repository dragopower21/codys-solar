"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";

const RESOURCES = [
  {
    title: "Solar ROI Basics",
    description:
      "Understand how solar panels pay for themselves and what return on investment you can realistically expect.",
    tag: "Guide",
  },
  {
    title: "Net Metering Explained",
    description:
      "Learn how net metering lets you sell excess energy back to the grid and lower your electric bill further.",
    tag: "Explainer",
  },
  {
    title: "What Affects System Size",
    description:
      "Roof area, shading, energy usage, and climate all play a role. Here's how we calculate the right system for you.",
    tag: "Guide",
  },
  {
    title: "Federal Solar Tax Credit",
    description:
      "The ITC offers a 30% tax credit on your solar installation. Here's how to claim it and what qualifies.",
    tag: "Incentives",
  },
  {
    title: "Solar Panels vs. Lease",
    description:
      "Buying, financing, and leasing each have trade-offs. We break down which option works best for different situations.",
    tag: "Comparison",
  },
  {
    title: "How Solar Monitoring Works",
    description:
      "Modern solar systems come with real-time monitoring apps that track production, savings, and system health.",
    tag: "Technology",
  },
];

export default function ResourcesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(dir: "left" | "right") {
    if (!scrollRef.current) return;
    const amount = 320;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  }

  return (
    <section id="resources" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary">
              Solar Resources &amp; Tools
            </h2>
            <p className="mt-2 text-muted-foreground text-lg">
              Learn the basics before your consultation.
            </p>
          </div>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border bg-white flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border bg-white flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2"
        >
          {RESOURCES.map((r) => (
            <article
              key={r.title}
              className="snap-start shrink-0 w-[280px] sm:w-[300px] rounded-2xl border border-border bg-white shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-4">
                <BookOpen className="size-5 text-primary" />
              </div>
              <span className="inline-block text-xs font-medium text-primary bg-secondary px-2.5 py-0.5 rounded-full w-fit mb-3">
                {r.tag}
              </span>
              <h3 className="font-semibold text-foreground mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {r.description}
              </p>
              <button className="mt-4 text-sm font-medium text-primary hover:underline text-left">
                Read more &rarr;
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
