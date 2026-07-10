const ENTRIES = [
  {
    title: "Real savings, no surprises",
    description:
      "Most of our customers see their electric bills drop by 50–80% in the first year. We show you exact projections before you commit — no inflated promises.",
  },
  {
    title: "Built to last, backed by us",
    description:
      "Every installation comes with a 25-year performance warranty and our workmanship guarantee. We use only tier-1 panels and certified inverters.",
  },
  {
    title: "A greener home, effortlessly",
    description:
      "The average Cody's Solar system offsets roughly 4 tons of CO₂ per year — that's like planting 100 trees annually, with zero effort on your part.",
  },
];

export default function ValueProps() {
  return (
    <section id="why-solar" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[5fr_7fr] gap-12 lg:gap-20">
          {/* Left: statement */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.15] text-foreground">
              Why homeowners choose Cody&rsquo;s Solar
            </h2>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed max-w-md">
              We take the complexity out of going solar so you can enjoy the
              benefits without the headaches.
            </p>
          </div>

          {/* Right: entries with hairline dividers */}
          <div>
            {ENTRIES.map((entry, i) => (
              <div
                key={entry.title}
                className={`py-7 ${i > 0 ? "border-t border-border" : "lg:pt-2 pt-0"}`}
              >
                <h3 className="font-display text-xl text-foreground mb-2">
                  {entry.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {entry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
