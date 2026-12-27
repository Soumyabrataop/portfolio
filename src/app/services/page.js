import Link from "next/link";
import { FiCalendar } from "react-icons/fi";
import { CAL_URL } from "@/components/siteConfig";

export const metadata = {
  title: "Services | Soumyabrata Mukherjee",
  description:
    "Freelance AI/LLM web apps, MCP integrations, workflow automation, security hardening, and technical writing.",
};

const services = [
  {
    index: "01",
    eyebrow: "[AI & SaaS]",
    title: "AI-Powered Web Apps",
    description:
      "End-to-end builds from clean React/Next.js interfaces and Python/FastAPI or Node.js APIs to LLM workflows, RAG pipelines, and deployment.",
    stack: "Next.js · React · FastAPI · Python · Supabase",
  },
  {
    index: "02",
    eyebrow: "[Automation & MCP]",
    title: "Tool Integrations & MCP Servers",
    description:
      "Custom Model Context Protocol (MCP) integrations, internal API glue, and automation pipelines that cut repetitive manual work across the tools your team already uses.",
    stack: "MCP · FastMCP · httpx · Node.js · Docker",
  },
  {
    index: "03",
    eyebrow: "[Security]",
    title: "Security Reviews & Hardening",
    description:
      "Practical architecture reviews, cloud/API posture checks, and AI agent security testing informed by real CSO startup work and Top 2% TryHackMe experience.",
    stack: "Red Teaming · AI Security · GCP · Auth & API Review",
  },
  {
    index: "04",
    eyebrow: "[Writing]",
    title: "Technical Writing & Documentation",
    description:
      "Clear developer guides, product docs, and SEO-friendly tutorials drawn from 3+ years of freelance technical writing.",
    stack: "Docs · Tutorials · Guides · Technical SEO",
  },
];

export default function Services() {
  const hasCal = Boolean(CAL_URL);

  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 pt-14 sm:pt-20 pb-20">
      {/* Header */}
      <header className="rise read-panel p-6 sm:p-7" style={{ "--d": "0ms" }}>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[var(--muted)]">
          <span>[Services]</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-emerald-500"
            />
            Available for freelance
          </span>
        </div>
        <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] mt-3">
          <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>services
        </h1>
        <p className="font-sans text-sm sm:text-base text-[var(--muted)] mt-2 max-w-[60ch] leading-relaxed">
          I help founders and teams ship AI-powered web apps, connect the tools
          they rely on, automate busywork, and harden what goes into production.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {hasCal ? (
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-[transform,background-color] duration-200 hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <FiCalendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book a call on Cal.com</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-[transform,background-color] duration-200 hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <FiCalendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book a call</span>
            </Link>
          )}
          <Link
            href="/projects"
            className="chip px-5 py-2.5 font-sans text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            See past work →
          </Link>
        </div>
      </header>

      {/* Services Grid */}
      <section aria-labelledby="services-list-heading" className="mt-10">
        <div className="mb-5 flex items-center justify-between font-mono text-xs">
          <h2 id="services-list-heading" className="font-normal eyebrow-pill">
            [What I Build]
          </h2>
          <span className="tabular-nums eyebrow-pill">
            [ {String(services.length).padStart(2, "0")} ]
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((service, idx) => (
            <article
              key={service.index}
              className="rise surface-tile rounded-2xl p-6 flex flex-col justify-between gap-5"
              style={{ "--d": `${60 + idx * 45}ms` }}
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                  <span>{service.eyebrow}</span>
                  <span className="tabular-nums">{service.index}</span>
                </div>
                <h3 className="mt-3 font-sans text-lg font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {service.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>
              </div>
              <p className="font-mono text-xs text-[var(--muted)]">
                {service.stack}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rise mt-10 read-panel p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5" style={{ "--d": "220ms" }}>
        <div className="min-w-0">
          <h2 className="font-sans text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[var(--ink)]">
            Have a project in mind?
          </h2>
          <p className="mt-1 font-sans text-sm text-[var(--muted)] max-w-[52ch]">
            Share what you are building and I will reply with scope, timeline,
            and next steps.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {hasCal ? (
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)] active:scale-[0.97]"
            >
              <FiCalendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book via Cal.com</span>
            </a>
          ) : (
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)] active:scale-[0.97]"
            >
              <FiCalendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get in touch</span>
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
