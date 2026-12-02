import { Check, Info } from "lucide-react";
import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How FORM/01 works from Discover and Plan through Design, Develop, and Test & Launch—with clear deliverables at every stage.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="OUR PROCESS"
          title="Five clear steps from first idea to live launch."
          description="Every website follows a structured sequence so scope stays clear, feedback happens early, and launch day holds zero surprises."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Process" }]}
        />

        <section
          aria-label="Detailed five-step workflow"
          className="bg-white py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <ol className="space-y-6">
              {siteConfig.processSteps.map((step) => (
                <li
                  key={step.step}
                  className="grid gap-6 rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 sm:p-8 lg:grid-cols-12 lg:items-start lg:gap-10"
                >
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E2DC] bg-white font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FB4616]">
                        {step.step}
                      </span>
                      <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#171717]">
                        {step.step} — {step.title}
                      </h2>
                    </div>

                    <p className="mt-4 text-base font-medium text-[#171717]">
                      {step.summary}
                    </p>
                    <p className="mt-2 text-[15px] leading-[1.7] text-[#66645F]">
                      {step.description}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E5E2DC] bg-white p-5 lg:col-span-5">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#66645F] uppercase">
                      What you receive
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {step.clientReceives.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#171717]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-5 py-4 text-sm leading-relaxed text-[#66645F]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
                aria-hidden="true"
              />
              <p>{siteConfig.processNote}</p>
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to start step 01?"
          description="Send a short overview of your project goals and we will map out the right structure together."
        />
      </main>
      <Footer />
    </>
  );
}
