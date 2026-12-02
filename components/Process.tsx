import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-[#E5E2DC] bg-white py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="process-heading"
          eyebrow="PROCESS"
          title="Five clear steps from brief to live website."
          description="No mystery timelines or complicated jargon—just structured milestones so you always know what comes next."
          align="split"
        />

        <ol className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.processSteps.map((item, idx) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-5 sm:p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E2DC] bg-white font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#171717]">
                    {item.step}
                  </span>
                  {idx === siteConfig.processSteps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[#FB4616]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="hidden h-px w-8 bg-[#E5E2DC] lg:block"
                    />
                  )}
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#66645F]">
                  {item.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-4 py-4 text-sm text-[#66645F] sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
              aria-hidden="true"
            />
            <p>{siteConfig.processNote}</p>
          </div>
          <Link
            href="/process"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#FB4616]"
          >
            <span>See detailed breakdown</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
