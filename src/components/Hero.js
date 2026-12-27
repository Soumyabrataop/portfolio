import React from "react";
import Link from "next/link";
import HeroVideo from "./HeroVideo";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: "https://github.com/Soumyabrataop",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-3.5 h-3.5 fill-current"
      >
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/soumyabrata-mukherjee-088b793a8/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-3.5 h-3.5 fill-current"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/xapparely",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-3.5 h-3.5 fill-current"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-transparent">
      <div className="max-w-5xl mx-auto px-6 sm:px-8 pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="rise read-panel rounded-3xl p-5 sm:p-7 lg:p-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,380px)] gap-7 lg:gap-8 items-center">
          {/* Left column */}
          <div className="min-w-0">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl overflow-hidden bg-white shrink-0 ring-1 ring-black/[0.06]">
                <img
                  src="/facing.webp"
                  alt="Soumyabrata Mukherjee"
                  width="72"
                  height="72"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <h1
                  id="hero-heading"
                  className="font-sans text-xl sm:text-[26px] font-semibold tracking-[-0.03em] leading-[1.15] text-[var(--ink)] sm:whitespace-nowrap"
                >
                  Soumyabrata Mukherjee
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <p className="font-sans text-xs sm:text-sm text-[var(--muted)] leading-snug">
                    Top 2% on TryHackMe | AI/ML | Open Source
                  </p>
                </div>
                <div
                  className="mt-2 flex items-center gap-1.5"
                  aria-label="Social links"
                >
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className="tap-expand inline-flex items-center gap-0.5 rounded-md font-mono text-[11px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
                    >
                      <span aria-hidden="true">[</span>
                      <span className="inline-flex items-center px-0.5">
                        {social.icon}
                      </span>
                      <span aria-hidden="true">]</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-5 font-sans text-sm sm:text-[15px] leading-[1.65] text-[var(--muted)] max-w-[50ch]">
              Building in public through Telegram and Discord · Student, Open
              Source Contributor &amp; Red Teamer.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                View Projects
              </a>
              <Link
                href="/contact"
                className="chip inline-flex items-center justify-center px-5 py-2.5 font-sans text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right column: convo artwork inside the same unified hero box */}
          <div className="w-full min-w-0">
            <HeroVideo />
          </div>
        </div>
      </div>
    </section>
  );
}
