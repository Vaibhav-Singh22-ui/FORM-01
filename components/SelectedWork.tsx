import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { portfolioProjects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="work-heading"
          eyebrow="FEATURED WORK"
          title="Real websites and web applications built to be used."
          description="Explore four live projects across emotional wellness, interactive multiplayer bidding, integrative healthcare, and personal developer branding."
          align="split"
        />

        <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 lg:gap-8">
          {portfolioProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              priority={index < 2}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-start sm:justify-end">
          <Link
            href="/work"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#171717]/25 bg-white px-6 py-3 text-sm font-semibold text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-white sm:w-auto"
          >
            <span>View All Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
