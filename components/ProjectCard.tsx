import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/data/projects";

interface ProjectCardProps {
  project: PortfolioProject;
  showTechnologies?: boolean;
  priority?: boolean;
}

export function ProjectCard({
  project,
  showTechnologies = true,
  priority = false,
}: ProjectCardProps) {
  const displayUrl = project.liveUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E2DC] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717]/30 hover:shadow-[0_16px_40px_rgba(23,23,23,0.06)]">
      <div>
        {/* Browser-Framed Real Project Screenshot */}
        <Link
          href={`/work/${project.slug}`}
          className="block border-b border-[#E5E2DC] bg-[#F3EFE6]"
          aria-label={`View ${project.title} case study`}
        >
          <div className="flex items-center justify-between border-b border-[#E5E2DC] bg-[#FAF9F6] px-3.5 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#FB4616]" />
              <span className="h-2 w-2 rounded-full bg-[#E5E2DC]" />
              <span className="h-2 w-2 rounded-full bg-[#E5E2DC]" />
            </div>
            <span className="max-w-[200px] truncate rounded-full border border-[#E5E2DC] bg-white px-2.5 py-0.5 text-[10px] font-medium text-[#66645F]">
              {displayUrl}
            </span>
            <span className="text-[10px] font-semibold text-[#66645F]">
              {project.index}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FAF9F6]">
            <Image
              src={project.heroImage}
              alt={project.heroImageAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
              priority={priority}
              className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        </Link>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold tracking-[0.06em] text-[#FB4616] uppercase">
              {project.category}
            </span>
            <span className="text-xs font-medium text-[#66645F]">
              {project.industryLabel}
            </span>
          </div>

          <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.02em] text-[#171717]">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors hover:text-[#FB4616]"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-[15px] leading-relaxed text-[#66645F]">
            {project.shortDescription}
          </p>

          {showTechnologies ? (
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[#E5E2DC] bg-[#F7F6F2] px-2.5 py-1 text-[11px] font-medium text-[#171717]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E2DC] px-5 py-3.5 sm:px-6">
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#FB4616]"
        >
          <span>View Case Study</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-[#FDFCF9] px-3.5 py-1.5 text-xs font-semibold text-[#171717] transition-colors hover:border-[#171717]"
        >
          <span>Live Project</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#66645F]" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
