import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function WhyForm01() {
  return (
    <section
      id="why-form01"
      aria-labelledby="why-heading"
      className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="why-heading"
          eyebrow="WHY FORM/01"
          title="Founder-led craft without agency bloat."
          description="When you work with FORM/01, you work directly with the person designing and building your site."
          align="split"
        />

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyForm01.map((item) => (
            <article
              key={item.index}
              className="rounded-2xl border border-[#E5E2DC] bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.12em] text-[#FB4616]">
                  {item.index}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#171717]/20" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-[#66645F]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-start sm:justify-end">
          <Link
            href="/about"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#171717]/25 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-white sm:w-auto"
          >
            <span>Meet the Founder</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
