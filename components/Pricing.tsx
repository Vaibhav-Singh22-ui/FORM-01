import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { PricingCard } from "./PricingCard";
import { SectionHeading } from "./SectionHeading";

export function Pricing() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="pricing-heading"
          eyebrow="PRICING"
          title="Clear starting points. Scoped honestly."
          description="Transparent launch pricing for common website scopes. Final quotes are confirmed after reviewing your exact requirements."
          align="split"
        />

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-3">
          {siteConfig.pricingPlans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-[#E5E2DC] bg-white px-5 py-4 text-sm leading-relaxed text-[#66645F] sm:flex-row sm:items-center">
          <p>
            <strong className="font-semibold text-[#171717]">
              Scope &amp; billing note:{" "}
            </strong>
            {siteConfig.pricingFootnote}
          </p>
          <Link
            href="/pricing"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#FB4616]"
          >
            <span>Full pricing details</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
