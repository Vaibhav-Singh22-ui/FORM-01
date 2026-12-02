"use client";

import { Maximize2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { ProjectGalleryItem } from "@/data/projects";

export function ProjectGallery({
  projectTitle,
  items,
}: {
  projectTitle: string;
  items: ProjectGalleryItem[];
}) {
  const [selected, setSelected] = useState<ProjectGalleryItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((item, idx) => {
          const isMobileShot = item.aspect === "mobile";
          return (
            <figure
              key={item.src}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E5E2DC] bg-white p-4 sm:p-5"
            >
              <button
                type="button"
                onClick={() => setSelected(item)}
                aria-label={`Inspect larger screenshot: ${item.caption}`}
                className="group relative block w-full overflow-hidden rounded-xl border border-[#E5E2DC] bg-[#F7F6F2] text-left cursor-pointer"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    isMobileShot ? "mx-auto aspect-[3/4] max-w-[260px] py-3" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className={`${
                      isMobileShot ? "object-contain" : "object-cover object-top"
                    } transition-transform duration-300 group-hover:scale-[1.015]`}
                  />
                </div>
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#171717] shadow-xs">
                  <Maximize2 className="h-3 w-3 text-[#FB4616]" aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </button>

              <figcaption className="mt-3.5 flex items-baseline gap-2.5 text-sm leading-relaxed text-[#66645F]">
                <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold text-[#FB4616]">
                  0{idx + 1}
                </span>
                <span>{item.caption}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot preview`}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[#E5E2DC] bg-[#F7F6F2] p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-[#171717]">
                {selected.caption}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5E2DC] bg-white text-[#171717] hover:border-[#171717] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E2DC] bg-white">
              <Image
                src={selected.src}
                alt={selected.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
