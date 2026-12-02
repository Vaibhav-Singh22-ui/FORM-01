import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent website starting prices from FORM/01: Starter Website from ₹4,999, Business Website from ₹9,999, and Custom Builds scoped honestly.",
  alternates: {
    canonical: "/pricing",
  },
};

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="PRICING"
          title="Honest starting points. Clear scope before you commit."
          description="Understand what is included in each tier, what is billed separately, and what affects your final project quote."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
        />

        {/* Pricing Tiers */}
        <section
          aria-label="Website packages"
          className="bg-white py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {siteConfig.pricingPlans.map((plan) => (
                <PricingCard key={plan.id} plan={plan} showExclusions />
              ))}
            </div>

            <p className="mt-8 rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-5 py-4 text-sm leading-relaxed text-[#66645F]">
              <strong className="font-semibold text-[#171717]">
                Important note:{" "}
              </strong>
              {siteConfig.pricingFootnote}
            </p>
          </div>
        </section>

        {/* What Affects the Final Quote */}
        <section
          aria-labelledby="quote-factors-heading"
          className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              headingId="quote-factors-heading"
              eyebrow="TRANSPARENCY"
              title="What affects the final quote."
              description="No hidden fees—every separate cost or scope expansion is discussed upfront."
              align="split"
            />

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {siteConfig.pricingFactors.map((factor, idx) => (
                <article
                  key={factor.title}
                  className="rounded-2xl border border-[#E5E2DC] bg-white p-6"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#171717]">
                    {factor.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#66645F]">
                    {factor.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing & Scope FAQ */}
        <section
          aria-labelledby="pricing-faq-heading"
          className="border-t border-[#E5E2DC] bg-white py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  headingId="pricing-faq-heading"
                  eyebrow="QUESTIONS"
                  title="Common billing and scope questions."
                />
              </div>
              <div className="lg:col-span-7">
                <FAQAccordion items={siteConfig.faqs} />
              </div>
            </div>
          </div>
        </section>

        <CTASection
          title="Have a specific scope in mind?"
          description="Share your requirements and get a straightforward quote tailored to your business."
          primaryLabel="Discuss Your Project"
        />
      </main>
      <Footer />
    </>
  );
}
