import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    q: "How much does a residential solar system cost?",
    a: "System costs vary based on your home's energy needs, roof size, and your location, but most residential installations fall between $15,000 and $30,000 before incentives. The federal Investment Tax Credit (ITC) can reduce that by 30%. During your free consultation, we provide an exact quote with all costs broken down — no surprises.",
  },
  {
    q: "Will solar panels work on my roof?",
    a: "Most roofs are suitable for solar. South-facing roofs with minimal shading are ideal, but east/west-facing roofs can also produce excellent results. We assess your roof's condition, angle, and shading during our design phase and only recommend a system if it makes financial sense for you.",
  },
  {
    q: "How long does installation take?",
    a: "The physical installation typically takes one day for a standard residential system. The full timeline from contract signing to your system being switched on is usually 4–8 weeks, depending on your local permit and utility approval timelines. We handle all of that paperwork for you.",
  },
  {
    q: "What happens if I sell my home?",
    a: "Solar systems increase your home's resale value. Studies show that homes with owned solar sell for approximately 4% more on average. If you have a solar loan, it can typically be transferred to the new buyer or paid off at closing.",
  },
  {
    q: "Do you offer financing options?",
    a: "Yes. We partner with several lending institutions to offer $0-down financing with competitive rates, typically between 3.99% and 6.99% APR. Many homeowners find that their monthly loan payment is less than what they were paying for electricity. We'll walk you through all options during your consultation.",
  },
  {
    q: "What maintenance do solar panels require?",
    a: "Very little. Solar panels have no moving parts and are designed to withstand decades of weather. An occasional rinse with a garden hose is usually sufficient. We also offer optional monitoring and maintenance plans that include annual inspections and performance checks.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-20 bg-muted">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Common questions from homeowners considering solar.
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-border shadow-sm p-6 sm:p-8">
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-foreground font-medium text-sm sm:text-base hover:text-primary">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
