import { faqs } from "@/data/content";
import { AccordionRow } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-44 pb-16 pt-12">
      <div className="container-nv">
        <SectionHeading
          id="faq-heading"
          title="Frequently Asked Questions"
          subtitle="Find answers to common questions about our products and delivery"
          action={{ label: "View All FAQs", href: "/pages/shipping-delivery" }}
        />
        <div className="grid items-start gap-x-[clamp(16px,2.8vw,40px)] gap-y-3 md:grid-cols-2" data-reveal>
          {faqs.map((f) => (
            <AccordionRow key={f.id} item={f} />
          ))}
        </div>
      </div>
    </section>
  );
}
