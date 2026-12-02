import { siteConfig } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-[#E5E2DC] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
          <div className="lg:col-span-6">
            <SectionHeading
              headingId="about-heading"
              eyebrow={siteConfig.about.eyebrow}
              title={siteConfig.about.heading}
            />
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-[#F7F6F2] px-3.5 py-1.5 text-xs font-semibold text-[#171717]">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#183D32]" />
              <span>{siteConfig.studioTypeNote}</span>
            </div>
            <p className="mt-5 max-w-[54ch] text-base leading-[1.7] text-[#66645F] sm:text-[17px]">
              {siteConfig.about.intro}
            </p>
            <p className="mt-4 max-w-[54ch] text-sm leading-[1.7] text-[#66645F]">
              {siteConfig.about.background}
            </p>
          </div>

          <div className="flex flex-col justify-center gap-4 lg:col-span-6">
            {siteConfig.about.values.slice(0, 3).map((value, idx) => (
              <div
                key={value.title}
                className="rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-5"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#171717]">
                    {value.title}
                  </h3>
                </div>
                <p className="mt-1.5 pl-6 text-sm leading-relaxed text-[#66645F]">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
