import { ArrowRight, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceVisual } from "@/components/ServiceCard";
import { getProjectBySlug } from "@/data/projects";
import { getServiceBySlug, studioServices } from "@/data/services";
import { siteConfig } from "@/data/site";

export function generateStaticParams() {
  return studioServices.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.shortDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relevantProjects = service.relevantProjectSlugs
    .map((projectSlug) => getProjectBySlug(projectSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const quoteHref = `/contact?need=${encodeURIComponent(service.enquiryOption)}`;

  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow={`SERVICE ${service.index}`}
          title={service.title}
          description={service.shortDescription}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.title },
          ]}
          aside={
            <div className="space-y-4 rounded-2xl border border-[#E5E2DC] bg-white p-5">
              <ServiceVisual type={service.visualType} />
              <Link
                href={quoteHref}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FB4616] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E03A0E]"
              >
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          }
        />

        {/* What It Is & Who Needs It */}
        <section className="bg-white py-14 sm:py-18 lg:py-22">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 sm:p-8 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FB4616] uppercase">
                  What It Is
                </p>
                <h2 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#171717]">
                  Clear scope, built around outcomes
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#66645F]">
                  {service.whatItIs}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 sm:p-8 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#183D32] uppercase">
                  Who Needs It
                </p>
                <h2 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#171717]">
                  Best suited for
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.whoNeedsIt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717]"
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
            </div>

            {/* What Is Included & Expected Deliverables */}
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                  What Is Included
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.whatsIncluded.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#66645F]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#183D32]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E2DC] bg-[#F7F6F2] p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                  Expected Deliverables
                </h2>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#171717]"
                    >
                      <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Project Process */}
        <section
          aria-labelledby="service-process-heading"
          className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-14 sm:py-18"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              headingId="service-process-heading"
              eyebrow="HOW WE WORK"
              title="Five-step delivery process"
            />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {siteConfig.processSteps.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-[#E5E2DC] bg-white p-5"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-[#171717]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#66645F]">
                    {step.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Relevant Portfolio Projects */}
        {relevantProjects.length > 0 ? (
          <section
            aria-labelledby="relevant-projects-heading"
            className="border-t border-[#E5E2DC] bg-white py-14 sm:py-18 lg:py-22"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <SectionHeading
                headingId="relevant-projects-heading"
                eyebrow="RELEVANT WORK"
                title="Examples from our live portfolio."
                align="split"
                description="Inspect how similar architecture, interface clarity, and responsive engineering appear in practice."
              />

              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
                {relevantProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <CTASection
          title={`Need help with ${service.title.toLowerCase()}?`}
          description="Send a short brief and we will walk through scope, timeline, and pricing transparently."
          primaryLabel="Request a Quote"
          primaryHref={quoteHref}
        />
      </main>
      <Footer />
    </>
  );
}
