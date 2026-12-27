import React from "react";
import Link from "next/link";
import GithubActivity from "@/components/GithubActivity";

export const metadata = {
  title: "About | Soumyabrata Mukherjee",
  description: "Background, education, focus areas, and open-source activity.",
};

const focusAreas = [
  {
    label: "[Education]",
    value:
      "B.Tech in Computer Science & Engineering, RCCIIT Kolkata (2024 – 2028).",
  },
  {
    label: "[Security]",
    value: "Red teaming, Top 2% on TryHackMe, and hands-on CTF writeups.",
  },
  {
    label: "[Engineering]",
    value: "AI/ML tooling, automation pipelines, and open-source software.",
  },
  {
    label: "[Public]",
    value: "Building in public through Telegram and Discord.",
  },
];

export default function About() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 pt-14 sm:pt-20 pb-20">
      {/* Header */}
      <header className="rise read-panel p-6" style={{ "--d": "0ms" }}>
        <p className="font-mono text-xs text-[var(--muted)]">[About]</p>
        <div className="mt-4 flex items-center gap-4 sm:gap-5">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white shrink-0">
            <img
              src="/facing.webp"
              alt="Soumyabrata Mukherjee"
              width="80"
              height="80"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)]">
              <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>about
            </h1>
            <p className="font-sans text-sm sm:text-base text-[var(--muted)] mt-1">
              Background, education, and building in public.
            </p>
          </div>
        </div>
      </header>

      {/* Editorial 2-Column Sections */}
      <div className="mt-14 space-y-14">
        {/* Bio Row */}
        <section
          aria-labelledby="about-bio-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "60ms" }}
        >
          <h2
            id="about-bio-label"
            className="font-mono text-xs font-normal md:pt-1.5"
          >
            <span className="eyebrow-pill">[Bio]</span>
          </h2>
          <div className="read-panel p-6 max-w-[68ch] space-y-5 font-sans text-[15px] sm:text-base leading-[1.75] text-[var(--muted)]">
            <p>
              I am{" "}
              <strong className="font-semibold text-[var(--ink)]">
                Soumyabrata Mukherjee
              </strong>
              , an{" "}
              <span className="font-medium text-[var(--ink)]">
                Open Source Contributor, Red Teamer, and Student.
              </span>
            </p>

            <p>
              Currently pursuing my Bachelor of Technology in Computer Science
              and Engineering at the{" "}
              <span className="font-medium text-[var(--ink)]">
                RCC Institute of Information Technology, Kolkata
              </span>{" "}
              (2024 – 2028).
            </p>

            <p>
              I specialize in building in public through platforms like Telegram
              and Discord, focusing on turning ideas into working prototypes
              using{" "}
              <span className="font-medium text-[var(--ink)]">
                AI, automation, and modern software engineering
              </span>{" "}
              practices.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-4 py-2 font-sans text-xs sm:text-sm font-medium text-[var(--cta-ink)] transition-colors duration-150 hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                View Projects
              </Link>
              <Link
                href="/work"
                className="chip px-4 py-2 font-sans text-xs sm:text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                View Work &amp; Experience →
              </Link>
              <Link
                href="/contact"
                className="chip px-4 py-2 font-sans text-xs sm:text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </section>

        {/* Focus Row */}
        <section
          aria-labelledby="about-focus-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "110ms" }}
        >
          <h2
            id="about-focus-label"
            className="font-mono text-xs font-normal md:pt-1"
          >
            <span className="eyebrow-pill">[Focus]</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[68ch]">
            {focusAreas.map((item) => (
              <div
                key={item.label}
                className="surface-tile rounded-2xl p-5 hover:bg-[var(--tile-hover)]"
              >
                <p className="font-mono text-[11px] text-[var(--muted)]">
                  {item.label}
                </p>
                <p className="font-sans text-sm leading-relaxed text-[var(--ink)] mt-1.5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Activity Row */}
        <section
          aria-labelledby="about-activity-label"
          className="rise grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-y-4 md:gap-x-8"
          style={{ "--d": "160ms" }}
        >
          <h2
            id="about-activity-label"
            className="font-mono text-xs font-normal md:pt-1"
          >
            <span className="eyebrow-pill">[Activity]</span>
          </h2>
          <div className="min-w-0">
            <GithubActivity username="Soumyabrataop" />
          </div>
        </section>
      </div>
    </div>
  );
}
