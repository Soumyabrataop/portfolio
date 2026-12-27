import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Work | Soumyabrata Mukherjee",
  description:
    "Experience, ambassador programs, leadership, volunteering, achievements, and education.",
};

const experience = [
  {
    role: "Associate Researcher",
    org: "Adof Labs",
    period: "Sep 2026 – Present · 4 mos",
    current: true,
    bullets: [],
    focus: null,
  },
  {
    role: "Chief Security Officer (CSO)",
    org: "Cognix AI",
    period: "Sep 2025 – Nov 2025 · 3 mos · Remote",
    current: false,
    bullets: [
      "Directed platform cybersecurity posture and oversaw cloud infrastructure security architecture.",
      "Engineered ZappAI, a SOTA AI UGC Video Generator monorepo using Turborepo and pnpm workspaces.",
    ],
    focus: "Red Teaming · Agentic AI Development",
  },
  {
    role: "Senior Content Writer",
    org: "Freelance",
    period: "Sep 2021 – Nov 2024 · 3 yrs 3 mos · Remote",
    current: false,
    bullets: [
      "Wrote tech-focused content and tutorials for blogs like Freeplay and SR7Themes, covering Blogger design elements (e.g., blockquotes, codeboxes, hero headers) and helping both blogs work toward Google AdSense approval.",
    ],
    focus: null,
  },
];

const leadership = [
  {
    role: "Ambassador",
    org: "TinyFish AI",
    period: null,
    current: false,
  },
  {
    role: "Ambassador",
    org: "ICPC AsiaWest Amritapuri",
    period: "Sep 2026 · 1 mo",
    current: false,
  },
  {
    role: "Cybersecurity Lead",
    org: "GDG on Campus RCCIIT",
    period: "Nov 2026 – Present · 2 mos",
    current: true,
  },
  {
    role: "Cybersecurity Lead",
    org: "RCCTechz",
    period: "Sep 2026 – Present · 4 mos",
    current: true,
  },
];

const volunteering = [
  {
    role: "Contributor (Supercontributor Badge, 2025)",
    org: "Hacktoberfest",
    period: "Oct 2025 & Oct 2026",
  },
  {
    role: "Contributor and Mentor",
    org: "Social Winter of Code (SWOC)",
    period: null,
  },
];

export default function Work() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 pt-14 sm:pt-20 pb-20">
      {/* Header */}
      <header className="rise read-panel p-6" style={{ "--d": "0ms" }}>
        <p className="font-mono text-xs text-[var(--muted)]">[Work]</p>
        <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] mt-3">
          <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>work
        </h1>
        <p className="font-sans text-sm sm:text-base text-[var(--muted)] mt-2 max-w-[60ch]">
          Research, security leadership, ambassador programs, open-source
          volunteering, and education.
        </p>
      </header>

      {/* Editorial 2-Column Sections */}
      <div className="mt-14 space-y-14">
        {/* Experience */}
        <section
          aria-labelledby="work-experience-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "50ms" }}
        >
          <h2
            id="work-experience-label"
            className="font-mono text-xs font-normal text-[var(--muted)] md:pt-1"
          >
            <span className="eyebrow-pill">[Experience]</span>
          </h2>
          <div className="space-y-4">
            {experience.map((item) => (
              <article
                key={`${item.org}-${item.role}`}
                className="surface-tile rounded-2xl p-6 hover:bg-[var(--tile-hover)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-sans text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
                      {item.role}
                    </h3>
                    <p className="font-sans text-sm text-[var(--muted)] mt-0.5">
                      {item.org}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.current && (
                      <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300">
                        Present
                      </span>
                    )}
                    <span className="font-mono text-xs text-[var(--muted)]">
                      {item.period}
                    </span>
                  </div>
                </div>

                {item.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.bullets.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1 h-1 rounded-full bg-[var(--muted)] shrink-0"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.focus && (
                  <p className="mt-4 font-mono text-xs text-[var(--muted)]">
                    {item.focus}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Ambassadors & Leadership */}
        <section
          aria-labelledby="work-leadership-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "100ms" }}
        >
          <h2
            id="work-leadership-label"
            className="font-mono text-xs font-normal text-[var(--muted)] md:pt-1"
          >
            <span className="eyebrow-pill">[Ambassadors &amp; Leadership]</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {leadership.map((item) => (
              <div
                key={`${item.org}-${item.role}`}
                className="surface-tile rounded-2xl p-5 hover:bg-[var(--tile-hover)] flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-sans text-sm sm:text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
                      {item.role}
                    </h3>
                    {item.current && (
                      <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 shrink-0">
                        Present
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-sm text-[var(--muted)] mt-0.5">
                    {item.org}
                  </p>
                </div>
                {item.period && (
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {item.period}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Volunteering */}
        <section
          aria-labelledby="work-volunteering-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "140ms" }}
        >
          <h2
            id="work-volunteering-label"
            className="font-mono text-xs font-normal text-[var(--muted)] md:pt-1"
          >
            <span className="eyebrow-pill">[Volunteering]</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {volunteering.map((item) => (
              <div
                key={`${item.org}-${item.role}`}
                className="surface-tile rounded-2xl p-5 hover:bg-[var(--tile-hover)] flex flex-col justify-between gap-2"
              >
                <div>
                  <h3 className="font-sans text-sm sm:text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
                    {item.role}
                  </h3>
                  <p className="font-sans text-sm text-[var(--muted)] mt-0.5">
                    {item.org}
                  </p>
                </div>
                {item.period && (
                  <p className="font-mono text-xs text-[var(--muted)]">
                    {item.period}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section
          aria-labelledby="work-achievements-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "180ms" }}
        >
          <h2
            id="work-achievements-label"
            className="font-mono text-xs font-normal text-[var(--muted)] md:pt-1"
          >
            <span className="eyebrow-pill">[Achievements]</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="surface-tile rounded-2xl p-5 hover:bg-[var(--tile-hover)]">
              <h3 className="font-sans text-sm sm:text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
                Top 2% on TryHackMe
              </h3>
              <p className="font-sans text-sm text-[var(--muted)] mt-1">
                CTF practice &amp; red-teaming writeups
              </p>
            </div>

            <a
              href="https://github.com/Soumyabrataop/gemini-python-api"
              target="_blank"
              rel="noopener noreferrer"
              className="group surface-tile rounded-2xl p-5 hover:bg-[var(--tile-hover)] hover:scale-[0.985] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-sans text-sm sm:text-base font-medium tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--link)] transition-colors duration-200">
                  25+ GitHub Stars on Gemini Python API
                </h3>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-[var(--muted)] group-hover:text-[var(--link)] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </div>
              <p className="font-mono text-xs text-[var(--muted)] mt-1">
                github.com/Soumyabrataop/gemini-python-api
              </p>
            </a>
          </div>
        </section>

        {/* Education */}
        <section
          aria-labelledby="work-education-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "220ms" }}
        >
          <h2
            id="work-education-label"
            className="font-mono text-xs font-normal text-[var(--muted)] md:pt-1"
          >
            <span className="eyebrow-pill">[Education]</span>
          </h2>
          <div className="surface-tile rounded-2xl p-6 hover:bg-[var(--tile-hover)]">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-sans text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
                  RCC Institute of Information Technology
                </h3>
                <p className="font-sans text-sm text-[var(--muted)] mt-0.5">
                  Bachelor of Technology, Computer Science and Engineering
                </p>
              </div>
              <span className="font-mono text-xs text-[var(--muted)] shrink-0">
                2024 – 2028
              </span>
            </div>
            <p className="mt-4 font-mono text-xs text-[var(--muted)]">
              Grade: <span className="text-[var(--ink)] font-medium">9.33</span>{" "}
              · Model Context Protocol (MCP) · Artificial Intelligence (AI)
            </p>
          </div>
        </section>

        {/* Footer CTA Row */}
        <section className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8" style={{ "--d": "260ms" }}>
          <span className="hidden md:block" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-4 py-2 font-sans text-xs sm:text-sm font-medium text-[var(--cta-ink)] transition-colors duration-150 hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="chip px-4 py-2 font-sans text-xs sm:text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              Contact Me
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
