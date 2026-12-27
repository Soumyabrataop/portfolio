import React from "react";
import Link from "next/link";
import { SiGithub } from "react-icons/si";
import { projects } from "./projectData";

const FEATURED_META = [
  {
    title: "Gemini Python API",
    category: "[Python Framework]",
    accent: "#6d28d9",
  },
  {
    title: "PatchBridge",
    category: "[AI Agent · MCP]",
    accent: "#27272a",
  },
  {
    title: "FLARE-On 13 Writeups",
    category: "[Reverse Engineering]",
    accent: "#b91c1c",
  },
  {
    title: "Prompt CI",
    category: "[LLM CI/CD]",
    accent: "#0f766e",
  },
];

export const featuredProjects = FEATURED_META.map((meta) => {
  const project = projects.find((item) => item.title === meta.title);
  return project
    ? { ...project, category: meta.category, accent: meta.accent }
    : null;
}).filter(Boolean);

function getStatusBadgeClass(status) {
  if (status.includes("⭐")) {
    return "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300";
  }
  if (status === "Active") {
    return "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300";
  }
  if (status === "Under Development") {
    return "bg-violet-500/15 text-violet-900 dark:bg-zinc-800 dark:text-zinc-200";
  }
  return "bg-neutral-200 text-neutral-700 dark:bg-neutral-700/60 dark:text-neutral-200";
}

export default function ProjectsPreview({ onTileEnter, onTileLeave }) {
  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="pt-4 pb-16 scroll-mt-32"
    >
      <div className="read-panel px-5 py-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <p className="font-mono text-[11px] text-[var(--muted)] mb-1.5">
            [Selected Work]
          </p>
          <h2
            id="projects-heading"
            className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]"
          >
            <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>projects
          </h2>
          <p className="mt-1 font-sans text-sm text-[var(--muted)] max-w-[56ch]">
            Verified open-source builds across Python frameworks, MCP agents, reverse engineering, and LLM CI/CD.
          </p>
        </div>

        <Link
          href="/projects"
          className="tap-expand inline-flex items-center gap-1.5 self-start sm:self-auto font-mono text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
        >
          <span>View all ({projects.length})</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {featuredProjects.map((project) => {
          const isGithub = project.link.includes("github.com");
          return (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(e) =>
                onTileEnter?.(
                  { label: project.title, color: project.accent },
                  e
                )
              }
              onMouseLeave={() => onTileLeave?.()}
              className="group surface-tile flex flex-col justify-between p-6 rounded-2xl hover:bg-[var(--tile-hover)] hover:scale-[0.985] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    {project.category}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0 ${getStatusBadgeClass(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-sans text-lg sm:text-[20px] font-semibold tracking-[-0.02em] leading-snug text-[var(--ink)] group-hover:text-[var(--link)] transition-colors duration-200">
                  {project.title}
                </h3>

                <p className="mt-2 font-sans text-sm text-[var(--muted)] leading-relaxed">
                  {project.description}
                </p>

                {project.techStack?.length > 0 && (
                  <p className="mt-5 font-mono text-xs text-[var(--muted)]">
                    {project.techStack.slice(0, 4).join(" · ")}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between font-mono text-xs text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
                <span className="inline-flex items-center gap-1.5">
                  {isGithub && (
                    <SiGithub className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{isGithub ? "View on GitHub" : "View Project"}</span>
                </span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                >
                  →
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
