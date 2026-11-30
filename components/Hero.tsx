"use client";

import { ArrowDownRight, ArrowRight, Lock, Monitor, Smartphone } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import { LinkButton } from "./Button";

export function Hero() {
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Positioning & CTAs */}
          <div className="animate-rise lg:col-span-5">
            <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#E5E2DC] bg-white px-3.5 py-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#FB4616]"
              />
              <span className="text-[11px] font-semibold tracking-[0.14em] text-[#171717] uppercase sm:text-xs">
                {siteConfig.hero.eyebrow}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="font-[family-name:var(--font-space-grotesk)] text-[38px] font-bold tracking-[-0.035em] leading-[1.03] text-[#171717] sm:text-5xl lg:text-[56px]"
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

            <p className="mt-6 max-w-[46ch] text-base leading-[1.6] text-[#66645F] sm:text-lg">
              {siteConfig.hero.supportingCopy}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <LinkButton href="#contact" variant="primary" size="lg">
                {siteConfig.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </LinkButton>
              <LinkButton href="#work" variant="secondary" size="lg">
                {siteConfig.hero.secondaryCta}
                <ArrowDownRight className="h-4 w-4 text-[#66645F]" aria-hidden="true" />
              </LinkButton>
            </div>

            {/* Subtle factual studio summary row */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5E2DC] pt-6">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Focus
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  Conversion &amp; Clarity
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Builds
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  Custom &amp; Responsive
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Model
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  Founder-led Studio
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Editorial Browser Mockup */}
          <div className="animate-rise-delay-1 relative lg:col-span-7">
            {/* Architectural Grid Frame Behind Mockup */}
            <div className="editorial-grid-bg relative rounded-3xl border border-[#E5E2DC] bg-[#EFECE5]/65 p-3 sm:p-6 lg:p-8">
              {/* Floating Capability Labels (visible on sm+ without obscuring content) */}
              <div className="mb-3 flex flex-wrap items-center gap-2 sm:mb-0">
                <div className="animate-float-slow inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] shadow-[0_6px_18px_rgba(23,23,23,0.06)] sm:absolute sm:-top-3 sm:left-8 sm:z-20">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FB4616]" />
                  {siteConfig.hero.floatingLabels[0]}
                </div>
                <div className="animate-float-slow-alt inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-[#171717] px-3 py-1.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(23,23,23,0.12)] sm:absolute sm:top-10 sm:-right-3 sm:z-20">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#FFE7DE]" />
                  {siteConfig.hero.floatingLabels[1]}
                </div>
                <div className="animate-float-slow inline-flex items-center gap-2 rounded-full border border-[#E5E2DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] shadow-[0_6px_18px_rgba(23,23,23,0.06)] sm:absolute sm:-bottom-3 sm:left-10 sm:z-20">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#183D32]" />
                  {siteConfig.hero.floatingLabels[2]}
                </div>
              </div>

              {/* Custom Browser Window */}
              <div
                className={`mx-auto overflow-hidden rounded-2xl border border-[#171717]/15 bg-white shadow-[0_24px_60px_rgba(23,23,23,0.1)] transition-all duration-300 ${
                  previewMode === "mobile" ? "max-w-[330px]" : "w-full"
                }`}
              >
                {/* Browser Top Chrome */}
                <div className="flex items-center justify-between border-b border-[#E5E2DC] bg-[#FAF9F6] px-3.5 py-2.5 sm:px-4">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FB4616]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5E2DC]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5E2DC]" />
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full border border-[#E5E2DC] bg-white px-3 py-1 text-[11px] font-medium text-[#66645F]">
                    <Lock className="h-3 w-3 text-[#183D32]" aria-hidden="true" />
                    <span>vaana.studio</span>
                  </div>

                  {/* Interactive Viewport Switch inside Browser Frame */}
                  <div
                    role="group"
                    aria-label="Preview fictional website viewport"
                    className="flex items-center gap-1 rounded-full border border-[#E5E2DC] bg-white p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setPreviewMode("desktop")}
                      aria-pressed={previewMode === "desktop"}
                      aria-label="Desktop preview"
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors cursor-pointer ${
                        previewMode === "desktop"
                          ? "bg-[#171717] text-white"
                          : "text-[#66645F] hover:text-[#171717]"
                      }`}
                    >
                      <Monitor className="h-3 w-3" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewMode("mobile")}
                      aria-pressed={previewMode === "mobile"}
                      aria-label="Mobile preview"
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors cursor-pointer ${
                        previewMode === "mobile"
                          ? "bg-[#171717] text-white"
                          : "text-[#66645F] hover:text-[#171717]"
                      }`}
                    >
                      <Smartphone className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Fictional Studio Website Inside Browser */}
                <div className="bg-[#FDFCF9] p-4 sm:p-6">
                  {/* Fictional Site Header */}
                  <div className="flex items-center justify-between border-b border-[#E5E2DC]/80 pb-3">
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 rounded-sm bg-[#183D32]"
                      />
                      <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.06em] text-[#171717] uppercase">
                        Atelier Vaana
                      </span>
                    </div>

                    {previewMode === "desktop" ? (
                      <div className="hidden items-center gap-4 text-[11px] font-medium text-[#66645F] sm:flex">
                        <span>Spaces</span>
                        <span>Practice</span>
                        <span className="rounded-full bg-[#171717] px-2.5 py-1 text-white">
                          Consult
                        </span>
                      </div>
                    ) : (
                      <span className="rounded-full border border-[#E5E2DC] px-2 py-0.5 text-[10px] font-medium text-[#171717]">
                        Menu
                      </span>
                    )}
                  </div>

                  {/* Fictional Site Hero Content */}
                  <div
                    className={`mt-5 grid gap-5 ${
                      previewMode === "desktop" ? "sm:grid-cols-12 sm:items-center" : "grid-cols-1"
                    }`}
                  >
                    <div className={previewMode === "desktop" ? "sm:col-span-7" : ""}>
                      <p className="text-[10px] font-semibold tracking-[0.14em] text-[#FB4616] uppercase">
                        Architecture &amp; Interiors
                      </p>
                      <h2
                        className={`mt-2 font-[family-name:var(--font-space-grotesk)] font-semibold tracking-[-0.03em] leading-[1.08] text-[#171717] ${
                          previewMode === "desktop" ? "text-xl sm:text-[26px]" : "text-xl"
                        }`}
                      >
                        Spaces shaped by daylight and quiet proportion.
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#66645F]">
                        Residential homes and calm hospitality interiors crafted across Bengaluru and Goa.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FB4616] px-3.5 py-1.5 text-[11px] font-semibold text-white">
                          Book a studio call
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span className="inline-flex items-center rounded-full border border-[#E5E2DC] bg-white px-3 py-1.5 text-[11px] font-medium text-[#171717]">
                          View works
                        </span>
                      </div>
                    </div>

                    {/* Architectural Visual Composition (Pure CSS/SVG) */}
                    <div className={previewMode === "desktop" ? "sm:col-span-5" : ""}>
                      <div className="relative overflow-hidden rounded-xl border border-[#E5E2DC] bg-[#F3EFE6] p-3">
                        <svg
                          viewBox="0 0 220 175"
                          fill="none"
                          aria-hidden="true"
                          className="h-auto w-full"
                        >
                          <rect width="220" height="175" rx="8" fill="#EAE4D7" />
                          {/* Sun / accent */}
                          <circle cx="172" cy="40" r="18" fill="#FB4616" />
                          {/* Architectural monolith */}
                          <rect x="24" y="42" width="84" height="112" rx="4" fill="#183D32" />
                          {/* Arch cutout */}
                          <path
                            d="M44 154V98C44 85.85 53.85 76 66 76C78.15 76 88 85.85 88 98V154H44Z"
                            fill="#F7F6F2"
                          />
                          {/* Terracotta stepped volume */}
                          <rect x="116" y="76" width="80" height="78" rx="4" fill="#D9B99B" />
                          <rect x="132" y="96" width="48" height="34" rx="2" fill="#171717" />
                          {/* Architectural baseline */}
                          <line x1="16" y1="154" x2="204" y2="154" stroke="#171717" strokeWidth="1.5" />
                        </svg>
                        <div className="mt-2 flex items-center justify-between text-[10px] font-medium text-[#66645F]">
                          <span>01 / COURTYARD HOUSE</span>
                          <span>2026</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Fictional Site Lower Strip */}
                  <div
                    className={`mt-5 grid gap-3 border-t border-[#E5E2DC] pt-4 ${
                      previewMode === "desktop" ? "grid-cols-3" : "grid-cols-2"
                    }`}
                  >
                    <div className="rounded-lg border border-[#E5E2DC] bg-white p-2.5">
                      <p className="text-[9px] font-semibold tracking-[0.1em] text-[#66645F] uppercase">
                        Residential
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#171717]">
                        Courtyard House
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#E5E2DC] bg-white p-2.5">
                      <p className="text-[9px] font-semibold tracking-[0.1em] text-[#66645F] uppercase">
                        Hospitality
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#171717]">
                        Veranda Pavilion
                      </p>
                    </div>
                    {previewMode === "desktop" ? (
                      <div className="rounded-lg bg-[#171717] p-2.5 text-white">
                        <p className="text-[9px] font-semibold tracking-[0.1em] text-[#FFE7DE] uppercase">
                          Inquiry
                        </p>
                        <p className="mt-1 text-xs font-medium">
                          3-step site plan →
                        </p>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              {/* Caption under mockup */}
              <div className="mt-3 flex items-center justify-between px-1 text-[11px] font-medium text-[#66645F]">
                <span>Illustrative hero showcase</span>
                <span>Interactive desktop / mobile toggle</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
