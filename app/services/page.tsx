import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { studioServices } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website Design, Website Development, Landing Page Development, and Website Redesign services from FORM/01—built with Next.js, React, and modern CSS.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow="SERVICES"
          title="Focused web services tailored for clarity and conversion."
          description="Whether you are launching something new or fixing an outdated website, every engagement is scoped honestly around what you actually need."
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
          aside={
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                Core Stack
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#171717]">
                Next.js, React, TypeScript, and modern CSS—with backend or
                database integration included when your project scope requires
                it.
              </p>
            </div>
          }
        />

        <section
          aria-label="Services overview"
          className="bg-white py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              {studioServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* Quick Fit Guidance */}
        <section
          aria-labelledby="fit-heading"
          className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              headingId="fit-heading"
              eyebrow="CHOOSING A SCOPE"
              title="Not sure which service fits best?"
              description="Each service has a dedicated breakdown page—or reach out directly and we will recommend the simplest path."
              align="split"
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {studioServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-5 transition-colors hover:border-[#171717]"
                >
                  <div>
                    <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                      {service.index}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-semibold text-[#171717] group-hover:text-[#FB4616]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#66645F]">
                      {service.whoNeedsIt[0]}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717]">
                    <span>View details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CTASection
          title="Ready to scope your website?"
          description="Share what you need—design, development, a focused landing page, or a redesign—and get a clear recommendation."
        />
      </main>
      <Footer />
    </>
  );
}
