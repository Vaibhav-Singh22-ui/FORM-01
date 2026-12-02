"use client";

import { ArrowDownRight, ArrowRight, ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { portfolioProjects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { LinkButton } from "./Button";

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = portfolioProjects[activeIndex];
  const displayUrl = activeProject.liveUrl
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-18 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Positioning & CTAs */}
          <div className="animate-rise lg:col-span-5">
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#FB4616]"
              />
              <span className="truncate text-[11px] font-semibold tracking-[0.12em] text-[#171717] uppercase sm:text-xs">
                {siteConfig.hero.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="heading-hero font-[family-name:var(--font-space-grotesk)] font-bold text-[#171717]"
            >
              {siteConfig.hero.headlineStart}
              <span className="relative inline-block text-[#FB4616]">
                {siteConfig.hero.headlineHighlight}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  fill="none"
                  className="absolute -bottom-1 left-0 w-full text-[#FB4616]/35"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8.5C45 3.5 130 2.5 178 7.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {siteConfig.hero.headlineEnd}
            </h1>

            <p className="mt-5 max-w-[46ch] text-base leading-[1.6] text-[#66645F] sm:mt-6 sm:text-lg">
              {siteConfig.hero.supportingCopy}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <LinkButton
                href="/contact"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>{siteConfig.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton
                href="/work"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <span>{siteConfig.hero.secondaryCta}</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#66645F]"
                  aria-hidden="true"
                />
              </LinkButton>
            </div>

            {/* Responsive Studio Summary Row */}
            <div className="mt-9 grid grid-cols-1 gap-4 border-t border-[#E5E2DC] pt-5 sm:grid-cols-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  Clarity &amp; Conversion
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Stack
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  Next.js, React &amp; CSS
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Studio
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  Founder-led · India
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Real Live Project Interactive Browser Showcase */}
          <div className="animate-rise-delay-1 lg:col-span-7">
            <div className="editorial-grid-bg rounded-2xl border border-[#E5E2DC] bg-[#EFECE5]/65 p-3 sm:rounded-3xl sm:p-5 lg:p-6">
              {/* Project Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Switch live portfolio project preview"
                className="mb-3 flex flex-wrap items-center gap-1.5 sm:mb-4"
              >
                {portfolioProjects.map((project, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveIndex(idx)}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? "border-[#171717] bg-[#171717] text-white"
                          : "border-[#E5E2DC] bg-white text-[#171717] hover:border-[#171717]/40"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          selected ? "bg-[#FB4616]" : "bg-[#66645F]/40"
                        }`}
                      />
                      <span>{project.shortTitle}</span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Browser Frame Displaying Actual Project Screenshot */}
              <div className="overflow-hidden rounded-xl border border-[#171717]/15 bg-white shadow-[0_20px_50px_rgba(23,23,23,0.1)] sm:rounded-2xl">
                {/* Browser Top Chrome */}
                <div className="flex items-center justify-between gap-2 border-b border-[#E5E2DC] bg-[#FAF9F6] px-3 py-2.5 sm:px-4">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FB4616]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5E2DC]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5E2DC]" />
                  </div>

                  <div className="flex min-w-0 items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#66645F]">
                    <Lock className="h-3 w-3 shrink-0 text-[#183D32]" aria-hidden="true" />
                    <span className="truncate">{displayUrl}</span>
                  </div>

                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${activeProject.title} live website`}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E5E2DC] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#171717] transition-colors hover:border-[#171717]"
                  >
                    <span className="hidden sm:inline">Live</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>

                {/* Actual Project Screenshot */}
                <div className="relative aspect-[16/10] w-full bg-[#FAF9F6]">
                  <Image
                    src={activeProject.heroImage}
                    alt={activeProject.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Caption & Case Study Link Bar */}
                <div className="flex flex-col justify-between gap-3 border-t border-[#E5E2DC] bg-[#FDFCF9] p-3.5 sm:flex-row sm:items-center sm:px-5 sm:py-3.5">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.1em] text-[#FB4616] uppercase">
                        {activeProject.category}
                      </span>
                      <span className="text-xs text-[#66645F]">·</span>
                      <span className="text-xs font-medium text-[#66645F]">
                        {activeProject.industryLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#171717]">
                      {activeProject.title}
                    </p>
                  </div>

                  <Link
                    href={`/work/${activeProject.slug}`}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#171717] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FB4616]"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
