"use client";

import React, { useState, useMemo, useRef } from "react";
import { projects } from "@/components/projectData";

const FILTERS = [
  { id: "All", label: "All" },
  { id: "Active", label: "Active" },
  { id: "Under Development", label: "In Progress" },
  { id: "Starred", label: "Starred" },
  { id: "Deprecated", label: "Deprecated" },
];

function getStatusClasses(status) {
  if (status.includes("⭐")) {
    return "bg-amber-500/15 text-amber-800 dark:text-amber-300";
  }
  if (status === "Active") {
    return "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300";
  }
  if (status === "Under Development") {
    return "bg-violet-500/15 text-violet-900 dark:bg-zinc-800 dark:text-zinc-200";
  }
  return "bg-neutral-500/15 text-[#525252] dark:text-[#b4b4bd]";
}

function getTabDomId(id) {
  return `projects-tab-${id.toLowerCase().replace(/\s+/g, "-")}`;
}

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const tabRefs = useRef([]);

  const filteredProjects = useMemo(() => {
    if (selectedFilter === "All") return projects;
    if (selectedFilter === "Starred") {
      return projects.filter((p) => p.status.includes("⭐"));
    }
    return projects.filter((p) => p.status === selectedFilter);
  }, [selectedFilter]);

  const countForFilter = (id) => {
    if (id === "All") return projects.length;
    if (id === "Starred") {
      return projects.filter((p) => p.status.includes("⭐")).length;
    }
    return projects.filter((p) => p.status === id).length;
  };

  const handleTabKeyDown = (event, index) => {
    const lastIndex = FILTERS.length - 1;
    let nextIndex = null;

    if (event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedFilter(FILTERS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 pt-14 sm:pt-20 pb-20">
      {/* Header */}
      <header className="rise read-panel p-6" style={{ "--d": "0ms" }}>
        <div className="flex items-center justify-between font-mono text-xs text-[var(--muted)]">
          <span>[Projects]</span>
          <span className="tabular-nums">
            [ {String(filteredProjects.length).padStart(2, "0")} ]
          </span>
        </div>
        <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] mt-3">
          <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>projects
        </h1>
        <p className="font-sans text-sm sm:text-base text-[var(--muted)] mt-2 max-w-[60ch]">
          Selected work across AI agents, LLM pipelines, security research, and
          open-source tools.
        </p>
      </header>

      {/* Sticky Borderless Solid Toolbar */}
      <div
        role="tablist"
        aria-label="Filter projects by status"
        className="toolbar-pill sticky top-[68px] z-30 rounded-full px-3 py-2.5 mt-8 mb-6 flex flex-wrap items-center gap-2"
      >
        {FILTERS.map((filter, idx) => {
          const isSelected = selectedFilter === filter.id;
          const count = countForFilter(filter.id);
          return (
            <button
              key={filter.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={getTabDomId(filter.id)}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="projects-grid"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedFilter(filter.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`tap-expand font-mono text-xs whitespace-nowrap rounded-full px-3 py-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
                isSelected
                  ? "bg-[var(--cta-bg)] text-[var(--cta-ink)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--tile)]"
              }`}
            >
              [{filter.label} <span className="tabular-nums">{count}</span>]
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div
        id="projects-grid"
        role="tabpanel"
        aria-labelledby={getTabDomId(selectedFilter)}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {filteredProjects.map((project, idx) => {
          const isDeprecated = project.status === "Deprecated";
          return (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group rise surface-tile rounded-2xl p-6 flex flex-col justify-between hover:bg-[var(--tile-hover)] hover:scale-[0.985] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              style={{ "--d": `${40 + (idx % 6) * 35}ms` }}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-[var(--muted)] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full shrink-0 ${getStatusClasses(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--link)] transition-colors duration-200 mt-4">
                  {project.title}
                </h2>

                <p className="font-sans text-sm text-[var(--muted)] leading-relaxed mt-2">
                  {project.description}
                </p>
              </div>

              <div className="pt-5 flex items-end justify-between gap-4">
                <p className="font-mono text-xs text-[var(--muted)] leading-relaxed">
                  {project.techStack.join(" · ")}
                </p>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-[var(--muted)] group-hover:text-[var(--link)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  {isDeprecated ? "Archive ↗" : "↗"}
                </span>
              </div>
            </a>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="surface-tile rounded-2xl p-12 text-center font-mono text-xs text-[var(--muted)]">
          No projects found for the selected category.
        </div>
      )}
    </div>
  );
}
