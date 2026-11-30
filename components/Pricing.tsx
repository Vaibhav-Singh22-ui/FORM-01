"use client";

import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Pricing() {
  const handleSelectPlan = (planId: string) => {
    const matchedOption =
      siteConfig.enquiryOptions.find((opt) =>
        opt.toLowerCase().startsWith(planId.toLowerCase())
      ) ?? planId;

    window.dispatchEvent(
      new CustomEvent("form01:select-service", { detail: matchedOption })
    );

    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-t border-[#E5E2DC] bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="pricing-heading"
          eyebrow="PRICING"
          title="Clear starting points. Scoped honestly."
          description="Transparent launch pricing for common website scopes. Final quotes are confirmed after reviewing your exact requirements."
          align="split"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {siteConfig.pricingPlans.map((plan) => (
            <article
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                plan.featured
                  ? "border-[#171717] bg-[#F7F6F2] shadow-[0_14px_34px_rgba(23,23,23,0.06)]"
                  : "border-[#E5E2DC] bg-[#FDFCF9]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                    {plan.name}
                  </h3>
                  {plan.badge ? (
                    <span className="rounded-full bg-[#FFE7DE] px-3 py-1 text-[11px] font-semibold text-[#C9340B]">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                <p className="mt-5 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl">
                  {plan.price}
                </p>

                <p className="mt-3 text-[15px] leading-relaxed text-[#66645F]">
                  {plan.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#E5E2DC] pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-[#171717]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    plan.featured
                      ? "bg-[#FB4616] text-white hover:bg-[#E03A0E]"
                      : "border border-[#171717]/20 bg-white text-[#171717] hover:border-[#171717] hover:bg-[#171717] hover:text-white"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-5 py-4 text-sm leading-relaxed text-[#66645F]">
          <strong className="font-semibold text-[#171717]">Scope &amp; extras note: </strong>
          {siteConfig.pricingFootnote}
        </p>
      </div>
    </section>
  );
}
