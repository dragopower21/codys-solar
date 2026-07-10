import Image from "next/image";
import { Check } from "lucide-react";

const BULLETS = [
  {
    title: "Transparent pricing",
    text: "You'll see every cost upfront — no hidden fees, no bait-and-switch.",
  },
  {
    title: "Permits & paperwork handled",
    text: "We manage all permits, utility interconnection, and HOA approvals.",
  },
  {
    title: "Performance guaranteed",
    text: "If your system underperforms our projections, we make it right.",
  },
  {
    title: "Local, certified crews",
    text: "Our installers are NABCEP-certified and live in your community.",
  },
];

export default function RiskSplit() {
  return (
    <section className="py-20 md:py-28 bg-sand">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-foreground mb-5">
              Going solar shouldn&rsquo;t be risky
            </h2>
            <p className="text-muted-foreground text-lg mb-9 max-w-md leading-relaxed">
              We built Cody&rsquo;s Solar around one idea: you should feel
              confident at every step. Here&rsquo;s how we back that up.
            </p>
            <div className="space-y-6">
              {BULLETS.map((b) => (
                <div key={b.title} className="flex gap-4">
                  <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-cta">
                    <Check className="size-3 text-cta-foreground" strokeWidth={3} />
                  </span>
                  <div>
                    <h4 className="font-semibold text-foreground">{b.title}</h4>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {b.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: photograph */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/home-evening.webp"
              alt="A home with rooftop solar panels at dusk, windows glowing"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
