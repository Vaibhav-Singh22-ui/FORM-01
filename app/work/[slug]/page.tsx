import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  Info,
  Lock,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ProjectGallery } from "@/components/ProjectGallery";
import { SectionHeading } from "@/components/SectionHeading";
import { getProjectBySlug, portfolioProjects } from "@/data/projects";

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.category} Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | FORM/01`,
      description: project.shortDescription,
      images: [project.heroImage],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = portfolioProjects.findIndex(
    (p) => p.slug === project.slug
  );
  const nextProject =
    portfolioProjects[(currentIndex + 1) % portfolioProjects.length];

  const displayUrl = project.liveUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <>
      <Navbar />
      <main id="main-content">
        {/* Case Study Hero */}
        <section
          aria-labelledby="case-study-heading"
          className="border-b border-[#E5E2DC] bg-[#F7F6F2] pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-16 lg:pb-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Work", href: "/work" },
                { label: project.title },
              ]}
            />

            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-8">
                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#FB4616] uppercase">
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-[#66645F]">
                    {project.industryLabel}
                  </span>
                </div>

                <h1
                  id="case-study-heading"
                  className="heading-page font-[family-name:var(--font-space-grotesk)] font-bold text-[#171717]"
                >
                  {project.title}
                </h1>

                <p className="mt-4 max-w-[60ch] text-base leading-[1.65] text-[#66645F] sm:text-lg">
                  {project.overview}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#FB4616] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E03A0E]"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#171717]/20 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#171717]"
                >
                  <span>Request a Similar Build</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Browser-Framed Primary Screenshot */}
            <div className="mt-10 overflow-hidden rounded-2xl border border-[#171717]/15 bg-white shadow-[0_24px_60px_rgba(23,23,23,0.08)]">
              <div className="flex items-center justify-between gap-3 border-b border-[#E5E2DC] bg-[#FAF9F6] px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FB4616]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E2DC]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E2DC]" />
                </div>
                <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white px-3 py-1 text-xs font-medium text-[#66645F]">
                  <Lock className="h-3 w-3 shrink-0 text-[#183D32]" aria-hidden="true" />
                  <span className="truncate">{displayUrl}</span>
                </div>
                <span className="text-xs font-semibold text-[#66645F]">
                  {project.index}
                </span>
              </div>

              <div className="relative aspect-[16/9] w-full bg-[#FAF9F6]">
                <Image
                  src={project.heroImage}
                  alt={project.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1240px) 100vw, 1240px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {project.honestNote ? (
              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#E5E2DC] bg-white px-4 py-3.5 text-xs leading-relaxed text-[#66645F] sm:text-sm">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FB4616]"
                  aria-hidden="true"
                />
                <p>{project.honestNote}</p>
              </div>
            ) : null}
          </div>
        </section>

        {/* Challenge & Solution */}
        <section className="bg-white py-14 sm:py-18 lg:py-22">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              <div className="rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FB4616] uppercase">
                  Challenge &amp; Objective
                </p>
                <h2 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#171717]">
                  What the interface needed to solve
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#66645F]">
                  {project.challenge}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#183D32] uppercase">
                  Solution &amp; Design Approach
                </p>
                <h2 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold text-[#171717]">
                  How the experience was structured
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-[#66645F]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features, UX Considerations & Verified Tech Stack */}
            <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-5">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                  Key Implemented Features
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#171717]"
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

              <div className="rounded-2xl border border-[#E5E2DC] bg-white p-6 sm:p-8 lg:col-span-4">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                  UX Considerations
                </h2>
                <ul className="mt-5 space-y-3">
                  {project.uxConsiderations.map((ux) => (
                    <li
                      key={ux}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#66645F]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]"
                      />
                      <span>{ux}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E5E2DC] bg-[#F7F6F2] p-6 sm:p-8 lg:col-span-3">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-semibold text-[#171717]">
                  Verified Technologies
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#66645F]">
                  Confirmed directly from the live deployed application.
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[#E5E2DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#171717]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Screenshot Gallery */}
        <section
          aria-labelledby="gallery-heading"
          className="border-t border-[#E5E2DC] bg-[#F7F6F2] py-14 sm:py-18 lg:py-22"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <SectionHeading
              headingId="gallery-heading"
              eyebrow="VISUAL WALKTHROUGH"
              title="Screens from the live website."
              description="Tap or click any screen below to inspect it at full size."
              align="split"
            />

            <div className="mt-10">
              <ProjectGallery
                projectTitle={project.title}
                items={project.gallery}
              />
            </div>

            {/* Next Project & Back to Work Navigation */}
            <div className="mt-12 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-[#E5E2DC] bg-white p-5 sm:flex-row sm:items-center sm:p-7">
              <Link
                href="/work"
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#66645F] transition-colors hover:text-[#171717]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>All Projects</span>
              </Link>

              <Link
                href={`/work/${nextProject.slug}`}
                className="group inline-flex min-h-[48px] items-center justify-between gap-4 rounded-xl border border-[#E5E2DC] bg-[#FDFCF9] px-5 py-3 transition-colors hover:border-[#171717] sm:justify-end"
              >
                <div className="text-left sm:text-right">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                    Next Case Study
                  </p>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-base font-bold text-[#171717] group-hover:text-[#FB4616]">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#171717] transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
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
