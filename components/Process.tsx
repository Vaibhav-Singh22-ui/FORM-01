import { Info } from "lucide-react";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="process-heading"
          eyebrow="OUR PROCESS"
          title="A simple process. No unnecessary complexity."
          description="Four straightforward stages from first conversation to live launch, with clear checkpoints along the way."
          align="split"
        />

        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E2DC] bg-[#F7F6F2] font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#171717]">
                    {item.step}
                  </span>
                  {idx < siteConfig.processSteps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="hidden h-px w-12 bg-[#E5E2DC] lg:block"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full bg-[#FB4616]"
                    />
                  )}
                </div>

                <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-[#66645F]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E5E2DC] bg-white px-4 py-3.5 text-sm text-[#66645F] sm:items-center">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616] sm:mt-0" aria-hidden="true" />
          <p>{siteConfig.processNote}</p>
        </div>
      </div>
    </section>
  );
}
