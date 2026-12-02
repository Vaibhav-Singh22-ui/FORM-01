import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { StudioService } from "@/data/services";

export function ServiceVisual({
  type,
}: {
  type: StudioService["visualType"];
}) {
  switch (type) {
    case "design":
      return (
        <div
          aria-hidden="true"
          className="flex h-20 items-center justify-between rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-4"
        >
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-lg border border-[#171717]/15 bg-white p-1.5">
              <div className="h-2.5 w-2.5 rounded-full bg-[#FB4616]" />
              <div className="mt-1.5 h-1.5 w-5 rounded bg-[#171717]" />
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-16 rounded bg-[#171717]" />
              <div className="h-1.5 w-24 rounded bg-[#66645F]/35" />
            </div>
          </div>
          <div className="flex gap-1.5">
            <span className="h-7 w-7 rounded-md border border-[#FB4616]/25 bg-[#FFE7DE]" />
            <span className="h-7 w-7 rounded-md bg-[#171717]" />
          </div>
        </div>
      );
    case "development":
      return (
        <div
          aria-hidden="true"
          className="flex h-20 items-center justify-between rounded-xl border border-[#E5E2DC] bg-[#171717] px-4 text-white"
        >
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center gap-2">
              <span className="text-[#FB4616]">&lt;/&gt;</span>
              <span className="text-[#E5E2DC]">app/page.tsx</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded bg-[#FB4616]" />
              <span className="h-1.5 w-14 rounded bg-white/25" />
            </div>
          </div>
          <div className="flex items-end gap-1">
            <span className="h-5 w-1.5 rounded-sm bg-white/30" />
            <span className="h-8 w-1.5 rounded-sm bg-white/50" />
            <span className="h-10 w-1.5 rounded-sm bg-[#FB4616]" />
          </div>
        </div>
      );
    case "landing":
      return (
        <div
          aria-hidden="true"
          className="flex h-20 items-center justify-between rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-4"
        >
          <div className="space-y-1.5">
            <div className="h-1.5 w-12 rounded bg-[#FB4616]" />
            <div className="h-2.5 w-28 rounded bg-[#171717]" />
            <div className="h-2 w-20 rounded bg-[#66645F]/35" />
          </div>
          <div className="rounded-full bg-[#FB4616] px-3.5 py-1.5 text-[11px] font-semibold text-white">
            Enquire →
          </div>
        </div>
      );
    case "redesign":
      return (
        <div
          aria-hidden="true"
          className="flex h-20 items-center justify-between rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] px-4"
        >
          <div className="flex items-center gap-3">
            <div className="h-11 w-14 rounded-md border border-dashed border-[#66645F]/40 bg-white/60 p-1.5">
              <div className="h-1.5 w-7 rounded bg-[#66645F]/30" />
              <div className="mt-1.5 h-1.5 w-9 rounded bg-[#66645F]/20" />
            </div>
            <span className="text-sm font-bold text-[#FB4616]">→</span>
            <div className="h-11 w-14 rounded-md border border-[#171717] bg-white p-1.5 shadow-xs">
              <div className="h-1.5 w-8 rounded bg-[#FB4616]" />
              <div className="mt-1.5 h-1.5 w-10 rounded bg-[#171717]" />
            </div>
          </div>
          <span className="rounded-full border border-[#E5E2DC] bg-white px-2.5 py-1 text-[10px] font-semibold text-[#183D32]">
            Refreshed
          </span>
        </div>
      );
  }
}

export function ServiceCard({ service }: { service: StudioService }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-[#FDFCF9] p-6 transition-all duration-200 hover:border-[#171717]/30 hover:bg-white sm:p-7">
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold tracking-[0.08em] text-[#FB4616]">
            {service.index}
          </span>
          <span className="h-px flex-1 bg-[#E5E2DC]" aria-hidden="true" />
        </div>

        <div className="mt-5">
          <ServiceVisual type={service.visualType} />
        </div>

        <h3 className="mt-6 font-[family-name:var(--font-space-grotesk)] text-2xl font-semibold tracking-[-0.02em] text-[#171717]">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-[#FB4616]"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#66645F]">
          {service.shortDescription}
        </p>
      </div>

      <div className="mt-6 border-t border-[#E5E2DC] pt-5">
        <ul className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#E5E2DC] bg-white px-3 py-1 text-xs font-medium text-[#171717]"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#171717] transition-colors hover:text-[#FB4616]"
          >
            <span>Explore {service.title}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
