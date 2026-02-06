import { DollarSign, ShieldCheck, Leaf } from "lucide-react";

const CARDS = [
  {
    icon: DollarSign,
    title: "Real Savings, No Surprises",
    description:
      "Most of our customers see their electric bills drop by 50–80% in the first year. We show you exact projections before you commit — no inflated promises.",
  },
  {
    icon: ShieldCheck,
    title: "Built to Last, Backed by Us",
    description:
      "Every installation comes with a 25-year performance warranty and our workmanship guarantee. We use only tier-1 panels and certified inverters.",
  },
  {
    icon: Leaf,
    title: "A Greener Home, Effortlessly",
    description:
      "The average Cody's Solar system offsets roughly 4 tons of CO₂ per year — that's like planting 100 trees annually, with zero effort on your part.",
  },
];

export default function ValueProps() {
  return (
    <section id="why-solar" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Why Homeowners Choose Cody&rsquo;s Solar
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We take the complexity out of going solar so you can enjoy the
            benefits without the headaches.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white border border-border p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-5">
                <card.icon className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {card.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
