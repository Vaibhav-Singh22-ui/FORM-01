import type { ReactNode } from "react";
import { type BreadcrumbItem, Breadcrumbs } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  aside?: ReactNode;
  headingId?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  aside,
  headingId = "page-hero-heading",
}: PageHeroProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="border-b border-[#E5E2DC] bg-[#F7F6F2] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <Breadcrumbs items={breadcrumbs} />
        ) : null}

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-9"}>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#FB4616]"
              />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#171717] uppercase">
                {eyebrow}
              </span>
            </div>

            <h1
              id={headingId}
              className="heading-page font-[family-name:var(--font-space-grotesk)] font-bold text-[#171717]"
            >
              {title}
            </h1>

            <p className="mt-4 max-w-[58ch] text-base leading-[1.65] text-[#66645F] sm:text-lg">
              {description}
            </p>
          </div>

          {aside ? <div className="lg:col-span-4">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
