import { CheckCircle2, Sun } from "lucide-react";

const BULLETS = [
  {
    title: "Transparent Pricing",
    text: "You'll see every cost upfront — no hidden fees, no bait-and-switch.",
  },
  {
    title: "Permit & Paperwork Handled",
    text: "We manage all permits, utility interconnection, and HOA approvals.",
  },
  {
    title: "Performance Guaranteed",
    text: "If your system underperforms our projections, we make it right.",
  },
  {
    title: "Local, Certified Crews",
    text: "Our installers are NABCEP-certified and live in your community.",
  },
];

export default function RiskSplit() {
  return (
    <section className="py-16 md:py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: copy */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              Going Solar Shouldn&rsquo;t
              <br />
              Be Risky
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md">
              We built Cody&rsquo;s Solar around one idea: you should feel
              confident at every step. Here&rsquo;s how we back that up.
            </p>
            <div className="space-y-5">
              {BULLETS.map((b) => (
                <div key={b.title} className="flex gap-3">
                  <CheckCircle2 className="size-5 text-cta mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {b.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 via-secondary to-brand-light/10 flex items-center justify-center overflow-hidden">
              <div className="text-center space-y-3">
                <div className="w-20 h-20 rounded-full bg-cta/20 flex items-center justify-center mx-auto">
                  <Sun className="size-10 text-cta" />
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  Solar panels on a modern home
                </p>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-cta/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
