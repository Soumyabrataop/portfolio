import React from "react";

export const blogPosts = [
  {
    title: "Solving a Critical DSA Problem from Rippling",
    category: "Algorithm / DSA",
    date: "Latest Post",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7455869675588194304/",
    description:
      "Deep dive analysis into solving complex algorithmic constraints and optimization techniques.",
  },
  {
    title: "Anthropic CVP Run 2: Opus 4.7 Runtime Trust",
    category: "AI Security",
    date: "Tech Insight",
    href: "https://www.linkedin.com/feed/update/urn:li:activity:7453669589072384000/",
    description:
      "Anthropic Cyber Verification Program (CVP) post testing if Opus 4.7 skips a security check under latency pressure.",
  },
  {
    title: "Demystifying CMA-ES & Merkle Trees in Agentic AI",
    category: "Agentic AI / ML",
    date: "Deep Dive",
    href: "https://www.linkedin.com/posts/soumyabrata-mukherjee-088b793a8_github-rightnow-aiopenfang-open-source-share-7437221060489687040-duJb/",
    description:
      "Breaking down CMA-ES blackbox optimization and how Merkle trees prevent tampering in agentic systems like OpenFang.",
  },
];

export default function BlogsSection({ onTileEnter, onTileLeave }) {
  return (
    <section
      id="blogs"
      aria-labelledby="blogs-heading"
      className="pt-4 pb-16 scroll-mt-32"
    >
      <div className="read-panel px-5 py-4 mb-5">
        <p className="font-mono text-[11px] text-[var(--muted)] mb-1.5">
          [Writing]
        </p>
        <h2
          id="blogs-heading"
          className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]"
        >
          <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>write
        </h2>
        <p className="mt-1 font-sans text-sm text-[var(--muted)] max-w-[56ch]">
          Thoughts on algorithms, AI security research, and technical experiments.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {blogPosts.map((post) => (
          <a
            key={post.href}
            href={post.href}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={(e) =>
              onTileEnter?.({ label: "Writing", color: "#52525b" }, e)
            }
            onMouseLeave={() => onTileLeave?.()}
            className="group surface-tile flex flex-col justify-between p-6 rounded-2xl hover:bg-[var(--tile-hover)] hover:scale-[0.985] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px] text-[var(--muted)]">
                <span>{post.category}</span>
                <span className="whitespace-nowrap shrink-0">{post.date}</span>
              </div>

              <h3 className="font-sans text-[15px] sm:text-base font-semibold leading-snug tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--link)] transition-colors duration-200">
                {post.title}
              </h3>

              <p className="mt-2.5 font-sans text-sm text-[var(--muted)] leading-relaxed">
                {post.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between font-mono text-xs text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
              <span>Read on LinkedIn</span>
              <span
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
