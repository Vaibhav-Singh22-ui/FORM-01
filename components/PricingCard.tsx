import { ArrowRight, Check, Minus } from "lucide-react";
import Link from "next/link";

export interface PricingPlanData {
  id: string;
  name: string;
  price: string;
  summary: string;
  featured: boolean;
  badge?: string;
  enquiryOption: string;
  features: string[];
  notIncluded?: string[];
  ctaLabel: string;
}

export function PricingCard({
  plan,
  showExclusions = false,
}: {
  plan: PricingPlanData;
  showExclusions?: boolean;
}) {
  const contactHref = `/contact?need=${encodeURIComponent(plan.enquiryOption)}`;

  return (
    <article
      className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
        plan.featured
          ? "border-[#171717] bg-[#F7F6F2] shadow-[0_14px_34px_rgba(23,23,23,0.06)]"
          : "border-[#E5E2DC] bg-[#FDFCF9]"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
            {plan.name}
          </h3>
          {plan.badge ? (
            <span className="rounded-full bg-[#FFE7DE] px-3 py-1 text-[11px] font-semibold text-[#C9340B]">
              {plan.badge}
            </span>
          ) : null}
        </div>

        <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-[-0.03em] text-[#171717] sm:text-4xl">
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

        {showExclusions && plan.notIncluded && plan.notIncluded.length > 0 ? (
          <div className="mt-5 border-t border-[#E5E2DC] pt-4">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
              Not included in base scope
            </p>
            <ul className="mt-2.5 space-y-2">
              {plan.notIncluded.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-[#66645F]"
                >
                  <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="mt-8 pt-2">
        <Link
          href={contactHref}
          className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 ${
            plan.featured
              ? "bg-[#FB4616] text-white hover:bg-[#E03A0E]"
              : "border border-[#171717]/20 bg-white text-[#171717] hover:border-[#171717] hover:bg-[#171717] hover:text-white"
          }`}
        >
          <span>{plan.ctaLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
