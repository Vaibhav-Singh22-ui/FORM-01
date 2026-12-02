import { siteConfig } from "@/data/site";
import { FAQAccordion } from "./FAQAccordion";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-[#E5E2DC] bg-white py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="faq-heading"
              eyebrow="FAQ"
              title="Questions before we start."
              description="Straight answers about timelines, mobile readiness, ownership, and how projects kick off."
            />
          </div>

          <div className="lg:col-span-7">
            <FAQAccordion items={siteConfig.faqs} />
          </div>
        </div>
      </div>
    </section>
  );
}
