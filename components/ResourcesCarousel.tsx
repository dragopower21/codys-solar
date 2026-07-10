const RESOURCES = [
  {
    title: "Solar ROI basics",
    description:
      "Understand how solar panels pay for themselves and what return on investment you can realistically expect.",
    tag: "Guide",
  },
  {
    title: "Net metering explained",
    description:
      "Learn how net metering lets you sell excess energy back to the grid and lower your electric bill further.",
    tag: "Explainer",
  },
  {
    title: "What affects system size",
    description:
      "Roof area, shading, energy usage, and climate all play a role. Here's how we calculate the right system for you.",
    tag: "Guide",
  },
  {
    title: "Federal solar tax credit",
    description:
      "The ITC offers a 30% tax credit on your solar installation. Here's how to claim it and what qualifies.",
    tag: "Incentives",
  },
  {
    title: "Solar panels vs. lease",
    description:
      "Buying, financing, and leasing each have trade-offs. We break down which option works best for different situations.",
    tag: "Comparison",
  },
  {
    title: "How solar monitoring works",
    description:
      "Modern solar systems come with real-time monitoring apps that track production, savings, and system health.",
    tag: "Technology",
  },
];

export default function ResourcesCarousel() {
  return (
    <section id="resources" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-foreground">
            Know before you go solar
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            The basics worth understanding before your consultation — we&rsquo;ll
            walk you through all of it in person, too.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {RESOURCES.map((r) => (
            <article key={r.title} className="border-t border-border pt-5">
              <p className="eyebrow mb-2">{r.tag}</p>
              <h3 className="font-display text-lg text-foreground mb-2">
                {r.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {r.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
