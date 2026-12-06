"use client";

import { useState } from "react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = ["All", "Full-Stack", "Frontend", "Systems & CLI"];

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const [expandedId, setExpandedId] = useState<string | null>(PROJECTS[0]?.id ?? null);

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap gap-2 sm:mb-8"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[36px] rounded-full border px-3.5 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                isActive
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border bg-surface text-muted hover:border-accent/40 hover:text-foreground"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
        {visibleProjects.map((project, index) => {
          const isExpanded = expandedId === project.id;
          return (
            <article
              key={project.id}
              className="flex min-w-0 flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 sm:p-6"
            >
              <div className="min-w-0">
                <div className="mb-3 flex items-center justify-between gap-3 sm:mb-4">
                  <span className="truncate font-mono text-xs text-accent">
                    0{index + 1} / {project.category}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-6 text-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {isExpanded && (
                  <div className="mt-5 rounded-xl border border-border bg-background/60 p-4 text-xs leading-5 text-muted">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Architecture &amp; Impact
                    </p>
                    <p className="mt-1.5 text-foreground/90">{project.architecture}</p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-4">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4 sm:mt-6">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) => (prev === project.id ? null : project.id))
                  }
                  aria-expanded={isExpanded}
                  className="py-1 font-mono text-xs text-accent hover:underline cursor-pointer"
                >
                  {isExpanded ? "Hide notes −" : "Architecture notes +"}
                </button>

                <div className="flex items-center gap-4 text-xs font-mono">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1 text-muted transition-colors hover:text-foreground"
                  >
                    Source ↗
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-1 text-foreground transition-colors hover:text-accent"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
