import Hero from "@/components/Hero";
import WorkShowcase from "@/components/WorkShowcase";

export default function Home() {
  return (
    <div className="bg-transparent text-[var(--ink)]">
      <Hero />

      {/* Why apparely? section between Hero and WorkShowcase */}
      <section
        id="why-apparely"
        aria-labelledby="why-apparely-heading"
        className="max-w-5xl mx-auto px-6 sm:px-8 pb-6 sm:pb-8"
      >
        <div
          className="rise read-panel rounded-3xl p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,360px)] gap-6 lg:gap-8 items-center"
          style={{ "--d": "80ms" }}
        >
          <div className="min-w-0 space-y-3">
            <p className="font-mono text-[11px] text-[var(--muted)]">
              [Why apparely?]
            </p>
            <h2
              id="why-apparely-heading"
              className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]"
            >
              <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>
              apparely
            </h2>
            <p className="font-sans text-sm sm:text-[15px] leading-[1.68] text-[var(--muted)] max-w-[54ch]">
              My real name —{" "}
              <span className="font-medium text-[var(--ink)]">
                Soumyabrata Mukherjee
              </span>{" "}
              — stays front and center for resumes, LinkedIn, and work history.
              I chose{" "}
              <span className="font-medium text-[var(--ink)]">apparely</span>{" "}
              (<span className="font-mono text-xs text-[var(--ink)]">apparely.pro</span>
              ,{" "}
              <span className="font-mono text-xs text-[var(--ink)]">@xapparely</span>)
              as a shorter, sharper banner to bring my security research, AI
              experiments, and open-source tools under one simple mark (
              <span className="font-mono text-xs font-medium text-[var(--ink)]">a:</span>)
              instead of repeating a long full name across every post, handle,
              and URL.
            </p>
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
