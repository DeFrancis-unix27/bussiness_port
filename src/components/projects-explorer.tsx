"use client";

import { useState } from "react";

import ProjectCard from "@/components/project-card";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const types = Array.from(
    new Set(projects.map((project) => project.type)),
  ).sort();
  const [activeType, setActiveType] = useState("All");
  const filtered =
    activeType === "All"
      ? projects
      : projects.filter((project) => project.type === activeType);

  return (
    <div>
      <h2 className="sr-only">Project list</h2>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter projects"
      >
        {["All", ...types].map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={activeType === type}
            onClick={() => setActiveType(type)}
            className={cn(
              "min-h-[2.5rem] rounded-full border px-4 py-2 text-sm font-semibold transition",
              activeType === type
                ? "border-accent-800 bg-accent-800 text-white"
                : "border-ink-900/15 bg-white/70 text-ink-700 hover:border-ink-900/30 hover:bg-white",
            )}
          >
            {type}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-3xl border border-dashed border-ink-900/15 bg-white/60 p-6 text-sm text-ink-700">
          Nothing in this category yet.
        </p>
      )}
    </div>
  );
}
