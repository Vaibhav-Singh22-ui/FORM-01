"use client";

import { useState } from "react";
import {
  type ProjectCategory,
  portfolioCategories,
  portfolioProjects,
} from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function WorkPortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects =
    selectedCategory === "All"
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-2"
      >
        {portfolioCategories.map((category) => {
          const active = selectedCategory === category;
          const count =
            category === "All"
              ? portfolioProjects.length
              : portfolioProjects.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                active
                  ? "border-[#171717] bg-[#171717] text-white"
                  : "border-[#E5E2DC] bg-white text-[#171717] hover:border-[#171717]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${
                  active
                    ? "bg-white/15 text-[#FFE7DE]"
                    : "bg-[#F7F6F2] text-[#66645F]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
