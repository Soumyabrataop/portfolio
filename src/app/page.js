import Link from "next/link";
import Hero from "@/components/Hero";
import WorkShowcase from "@/components/WorkShowcase";
import HireButton from "@/components/HireButton";

export default function Home() {
  return (
    <div className="bg-transparent text-[var(--ink)]">
      <Hero />

      {/* Why apparely? + Why hire me? section */}
      <section
        id="why-apparely"
        aria-labelledby="why-apparely-heading"
        className="max-w-5xl mx-auto px-6 sm:px-8 pb-6 sm:pb-8"
      >
        <div
          className="rise read-panel rounded-3xl p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] gap-6 lg:gap-8 items-center"
          style={{ "--d": "80ms" }}
        >
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-[11px] text-[var(--muted)]">
                [a:apparely]
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-800 dark:text-emerald-300">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                />
                Available for freelance projects
              </span>
            </div>

            <h2
              id="why-apparely-heading"
              className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]"
            >
              Why hire me?
            </h2>

            <div className="space-y-3 max-w-[34ch] font-sans text-sm sm:text-[15px] leading-[1.68] text-[var(--muted)]">
              <p className="text-xl sm:text-2xl font-medium leading-snug tracking-[-0.02em] text-[var(--ink)]">
                I&apos;ve worked with brands like Tinyfish, Cognix AI, and
                AdofLabs, and helped make them secure.
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <HireButton />

              <Link
                href="/services"
                className="chip inline-flex items-center justify-center px-5 py-2.5 font-sans text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                Services I offer →
              </Link>
            </div>
          </div>

          <div className="w-full min-w-0">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0a0a0d] shadow-[0_14px_34px_-18px_rgba(23,19,31,0.34)] dark:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.75)] ring-1 ring-black/[0.08] dark:ring-white/10">
              <img
                src="/apparely/vortex-a.webp"
                alt="a: purple halftone vortex visual"
                width="720"
                height="405"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center scale-[1.12] select-none"
              />
            </div>
          </div>
        </div>
      </section>

      <WorkShowcase />
    </div>
  );
}
