"use client";

import { ArrowUpRight, CheckCircle2, Clock, MapPin, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { type ConceptProject, conceptProjects } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";

function NookMockup({ expanded = false }: { expanded?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#DFD6C7] bg-[#FBF7F0] text-[#261E1A] ${
        expanded ? "p-6 sm:p-8" : "p-4 sm:p-5"
      }`}
    >
      {/* Editorial Cafe Header */}
      <div className="flex items-center justify-between border-b border-[#E7DEC9] pb-2.5">
        <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-bold tracking-[0.2em] uppercase">
          NOOK®
        </span>
        <div className="flex items-center gap-3 text-[10px] font-medium text-[#6C5E53]">
          <span>Menu</span>
          <span>Roastery</span>
          <span className="rounded-full bg-[#183D32] px-2.5 py-0.5 text-white">
            Visit
          </span>
        </div>
      </div>

      {/* Warm Asymmetric Hospitality Composition */}
      <div className="mt-4 grid grid-cols-12 items-center gap-3">
        <div className="col-span-7">
          <p className="text-[9px] font-semibold tracking-[0.14em] text-[#C86D3B] uppercase">
            Indiranagar · Daily 8am–9pm
          </p>
          <p
            className={`mt-1.5 font-[family-name:var(--font-space-grotesk)] font-semibold tracking-[-0.03em] leading-[1.06] ${
              expanded ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            }`}
          >
            Morning pour, slow afternoons.
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-[#6C5E53]">
            Small-batch filter coffee, warm cardamom buns, and quiet courtyard tables.
          </p>
        </div>

        {/* Custom Arched Coffee Visual */}
        <div className="col-span-5">
          <div className="rounded-t-full rounded-b-lg bg-[#183D32] p-3 text-center text-[#FBF7F0]">
            <svg
              viewBox="0 0 80 70"
              fill="none"
              aria-hidden="true"
              className="mx-auto h-14 w-auto"
            >
              <path
                d="M32 14C32 10 35 8 35 4"
                stroke="#E7DEC9"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M44 16C44 12 47 10 47 6"
                stroke="#E7DEC9"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M22 24H54V41C54 49.8366 46.8366 57 38 57C29.1634 57 22 49.8366 22 41V24Z"
                fill="#FBF7F0"
              />
              <path
                d="M54 28H59C62.3137 28 65 30.6863 65 34C65 37.3137 62.3137 40 59 40H54"
                stroke="#FBF7F0"
                strokeWidth="2.5"
              />
              <rect x="18" y="59" width="40" height="3" rx="1.5" fill="#C86D3B" />
            </svg>
            <p className="mt-1 text-[9px] tracking-[0.12em] text-[#E7DEC9] uppercase">
              House Roast
            </p>
          </div>
        </div>
      </div>

      {/* Menu Pairing Strip */}
      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E7DEC9] pt-3">
        <div className="flex items-center justify-between rounded-lg bg-white/80 px-2.5 py-2 text-[10px]">
          <span className="font-medium">Single Origin V60</span>
          <span className="font-semibold text-[#183D32]">₹240</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-white/80 px-2.5 py-2 text-[10px]">
          <span className="inline-flex items-center gap-1 font-medium">
            <MapPin className="h-3 w-3 text-[#C86D3B]" aria-hidden="true" />
            12th Main Rd
          </span>
          <span className="font-semibold text-[#C86D3B]">Directions →</span>
        </div>
      </div>
    </div>
  );
}

function NorthstarMockup({ expanded = false }: { expanded?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#DCE3EE] bg-white text-[#13203B] ${
        expanded ? "p-6 sm:p-8" : "p-4 sm:p-5"
      }`}
    >
      {/* Top Announcement Strip */}
      <div className="mb-3 flex items-center justify-between rounded-md bg-[#13203B] px-3 py-1.5 text-[10px] font-medium text-white">
        <span>Northstar Academy · Admissions Open</span>
        <span className="text-[#FFE7DE]">Apply →</span>
      </div>

      {/* Structured Course Discovery Header */}
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-8">
          <p className="text-[9px] font-bold tracking-[0.12em] text-[#FB4616] uppercase">
            Structured Exam &amp; Skill Cohorts
          </p>
          <p
            className={`mt-1 font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] leading-[1.08] ${
              expanded ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
            }`}
          >
            Learn with clarity. Build real exam confidence.
          </p>
        </div>
        <div className="col-span-4 flex flex-col justify-between rounded-lg bg-[#EEF2F7] p-2.5 text-right">
          <span className="text-[9px] font-semibold tracking-wider text-[#53627C] uppercase">
            Next Batch
          </span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#13203B]">
            15 Seats
          </span>
        </div>
      </div>

      {/* Three Course Track Cards */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { code: "TRACK 01", name: "Foundations", tag: "8 Weeks" },
          { code: "TRACK 02", name: "Practice Labs", tag: "Weekly" },
          { code: "TRACK 03", name: "1:1 Review", tag: "Mentored" },
        ].map((track) => (
          <div
            key={track.code}
            className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2"
          >
            <p className="text-[8px] font-bold tracking-[0.1em] text-[#53627C]">
              {track.code}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-[#13203B]">
              {track.name}
            </p>
            <p className="mt-1 text-[9px] font-medium text-[#FB4616]">{track.tag}</p>
          </div>
        ))}
      </div>

      {/* Strong Enquiry Bar */}
      <div className="mt-3.5 flex items-center justify-between rounded-lg border border-[#DCE3EE] bg-[#F8FAFC] px-3 py-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-[#53627C]">
          <Clock className="h-3 w-3 text-[#13203B]" aria-hidden="true" />
          Free 15-min counseling call
        </span>
        <span className="rounded-md bg-[#FB4616] px-2.5 py-1 text-[10px] font-semibold text-white">
          Book call
        </span>
      </div>
    </div>
  );
}

function AsterMockup({ expanded = false }: { expanded?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-[#2D2D2B] bg-[#171717] text-white ${
        expanded ? "p-6 sm:p-8" : "p-4 sm:p-5"
      }`}
    >
      {/* SaaS Top Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span
            aria-hidden="true"
            className="flex h-4 w-4 items-center justify-center rounded bg-[#FB4616] text-[9px] font-bold text-white"
          >
            A
          </span>
          <span className="font-[family-name:var(--font-space-grotesk)] text-xs font-semibold tracking-tight">
            aster.app
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-[#B8B4AC]">
          <span>Features</span>
          <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#171717]">
            Start free
          </span>
        </div>
      </div>

      {/* Centered Product-Led SaaS Hero */}
      <div className="mt-4 text-center">
        <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[9px] font-medium text-[#FFE7DE]">
          <Sparkles className="h-2.5 w-2.5 text-[#FB4616]" aria-hidden="true" />
          v2.4 Product Changelog
        </span>
        <p
          className={`mx-auto mt-2 max-w-[22ch] font-[family-name:var(--font-space-grotesk)] font-semibold tracking-[-0.03em] leading-[1.08] ${
            expanded ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
          }`}
        >
          Release notes your users actually read.
        </p>

        {/* Inline Email Capture Pill */}
        <div className="mx-auto mt-3 flex max-w-[260px] items-center justify-between rounded-full border border-white/15 bg-[#242422] p-1 pl-3">
          <span className="text-[10px] text-[#9E9B94]">founder@company.io</span>
          <span className="rounded-full bg-[#FB4616] px-2.5 py-1 text-[10px] font-semibold text-white">
            Get access
          </span>
        </div>
      </div>

      {/* Product UI Canvas Preview */}
      <div className="mt-4 rounded-lg border border-white/10 bg-[#222220] p-2.5">
        <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[9px]">
          <span className="font-semibold text-white">Workspace Feed</span>
          <span className="inline-flex items-center gap-1 rounded bg-[#183D32] px-1.5 py-0.5 text-[#A7F3D0]">
            <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
            Published
          </span>
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="flex items-center justify-between rounded bg-[#171717] px-2.5 py-1.5 text-[10px]">
            <span className="text-[#E5E2DC]">Keyboard quick-filter</span>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] text-[#FFE7DE]">
              Feature
            </span>
          </div>
          <div className="flex items-center justify-between rounded bg-[#171717] px-2.5 py-1.5 text-[10px]">
            <span className="text-[#E5E2DC]">Webhook digest alerts</span>
            <span className="rounded bg-[#FB4616]/20 px-1.5 py-0.5 text-[8px] text-[#FB4616]">
              Live
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function renderProjectMockup(id: ConceptProject["id"], expanded = false) {
  switch (id) {
    case "nook":
      return <NookMockup expanded={expanded} />;
    case "northstar":
      return <NorthstarMockup expanded={expanded} />;
    case "aster":
      return <AsterMockup expanded={expanded} />;
  }
}

export function SelectedWork() {
  const [activeProject, setActiveProject] = useState<ConceptProject | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeProject]);

  return (
    <section id="work" aria-labelledby="work-heading" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          headingId="work-heading"
          eyebrow="SELECTED WORK"
          title="A few ways good design moves business forward."
          description="Concept demonstrations crafted to show how distinct layout hierarchy and visual direction solve real business goals."
          align="split"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {conceptProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#171717]/30 hover:shadow-[0_16px_40px_rgba(23,23,23,0.06)] sm:p-5"
            >
              <div>
                {/* Distinct Website Concept Preview */}
                <div className="overflow-hidden rounded-xl">
                  {renderProjectMockup(project.id)}
                </div>

                {/* Metadata Row */}
                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-[#66645F]">
                    0{index + 1} · {project.category}
                  </span>
                  <span className="inline-flex items-center rounded-full border border-[#FB4616]/25 bg-[#FFE7DE]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#C9340B]">
                    {project.label}
                  </span>
                </div>

                <h3 className="mt-2.5 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-[-0.02em] text-[#171717]">
                  {project.name}
                </h3>

                <p className="mt-2 text-[15px] leading-relaxed text-[#66645F]">
                  {project.goal}
                </p>
              </div>

              <div className="mt-6 border-t border-[#E5E2DC] pt-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex min-h-[44px] w-full items-center justify-between rounded-xl px-2 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#F7F6F2] hover:text-[#FB4616] cursor-pointer"
                >
                  <span>Inspect concept brief</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Concept Brief Modal */}
      {activeProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/65 p-4 backdrop-blur-xs"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E5E2DC] bg-[#F7F6F2] p-5 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#FB4616]/25 bg-[#FFE7DE] px-2.5 py-0.5 text-[11px] font-semibold text-[#C9340B]">
                    {activeProject.label}
                  </span>
                  <span className="text-xs font-medium text-[#66645F]">
                    {activeProject.category}
                  </span>
                </div>
                <h3
                  id="concept-modal-title"
                  className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#171717] sm:text-3xl"
                >
                  {activeProject.name} — Concept Overview
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close concept modal"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E5E2DC] bg-white text-[#171717] hover:border-[#171717] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">{renderProjectMockup(activeProject.id, true)}</div>

            <div className="mt-6 grid gap-4 rounded-xl border border-[#E5E2DC] bg-white p-5 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Intended Audience
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  {activeProject.audience}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Conversion Flow
                </p>
                <p className="mt-1 text-sm font-medium text-[#171717]">
                  {activeProject.conversionPath}
                </p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#66645F] uppercase">
                  Design Direction
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#66645F]">
                  {activeProject.designFocus}
                </p>
              </div>
              <div className="sm:col-span-2 flex items-center justify-between border-t border-[#E5E2DC] pt-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[#66645F]">Palette:</span>
                  <div className="flex items-center gap-1.5">
                    {activeProject.palette.map((hex) => (
                      <span
                        key={hex}
                        title={hex}
                        className="h-5 w-5 rounded-full border border-[#171717]/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </div>
                <a
                  href="#contact"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#FB4616] px-4 py-2 text-sm font-semibold text-white hover:bg-[#E03A0E]"
                >
                  Build something similar
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
