import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { portfolioProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Vaibhav Singh, founder of FORM/01—an independent digital studio in India combining computer science, AI & ML fundamentals, and clean web design.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PageHero
          eyebrow={siteConfig.about.eyebrow}
          title={siteConfig.about.heading}
          description={siteConfig.about.intro}
          breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
          aside={
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-[#F7F6F2] px-3 py-1 text-xs font-semibold text-[#171717]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#183D32]"
                />
                <span>{siteConfig.about.badge}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#66645F]">
                Founded and led by{" "}
                <strong className="font-semibold text-[#171717]">
                  {siteConfig.contact.founderName}
                </strong>
                . Every project is handled personally from planning to launch.
              </p>
            </div>
          }
        />

        {/* Founder Story & Approach */}
        <section className="bg-white py-14 sm:py-18 lg:py-22">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 sm:p-8 lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FB4616] uppercase">
                  Founder Background
                </p>
                <h2 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#171717]">
                  Vaibhav Singh — Computer Science, AI &amp; ML, and Web Craft
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#66645F]">
                  {siteConfig.about.background}
                </p>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#66645F]">
                  {siteConfig.about.approach}
                </p>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-[#171717] p-6 text-white sm:p-8 lg:col-span-6">
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#FFE7DE] uppercase">
                    How We Work With Clients
                  </p>
                  <h2 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-white">
                    Small by design, accountable in practice.
                  </h2>
                  <p className="mt-4 text-[15px] leading-[1.75] text-[#C7C3BA]">
                    You never get handed off to junior layers or left chasing
                    updates. Scope, timelines, and design decisions stay direct
                    and transparent from your first message to deployment.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/15 pt-6">
                  <Link
                    href="/work"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FB4616] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E03A0E]"
                  >
                    <span>Explore Selected Work</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <span>Message Vaibhav</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Studio Values */}
        <section
          aria-labelledby="values-heading"
          className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              headingId="values-heading"
              eyebrow="VALUES"
              title="Principles behind every project."
              align="left"
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {siteConfig.about.values.map((value, idx) => (
                <article
                  key={value.title}
                  className="rounded-2xl border border-[#E5E2DC] bg-white p-6"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#66645F]">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Projects Link Grid */}
        <section
          aria-labelledby="about-work-heading"
          className="border-t border-[#E5E2DC] bg-white py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              headingId="about-work-heading"
              eyebrow="SELECTED PROJECTS"
              title="Recent websites and applications."
              description="Explore the live builds behind FORM/01 across wellness, interactive web apps, healthcare, and personal branding."
              align="split"
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {portfolioProjects.slice(0, 2).map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  showTechnologies={false}
                />
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#171717] transition-colors hover:text-[#FB4616]"
              >
                <span>View all four projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
