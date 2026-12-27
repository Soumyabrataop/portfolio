import React from "react";

export const metadata = {
  title: "Contact | Soumyabrata Mukherjee",
  description:
    "Reach out for collaborations, open-source work, or security discussions.",
};

const socialLinks = [
  {
    name: "GitHub (Current)",
    handle: "@Soumyabrataop",
    description:
      "Primary development workspace, AI tools, and active contributions.",
    href: "https://github.com/Soumyabrataop",
    tag: "Active",
    iconColor: "text-[var(--ink)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "GitHub (Past Archive)",
    handle: "@Soumyabrata-eng",
    description:
      "Previous projects, early engineering archives, and legacy codebases.",
    href: "https://github.com/Soumyabrata-eng",
    tag: "Archive",
    iconColor: "text-[var(--muted)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    handle: "Soumyabrata Mukherjee",
    description:
      "Professional networking, posts on DSA, AI research, and updates.",
    href: "https://linkedin.com/in/soumyabrata-mukherjee-088b793a8",
    tag: "Connect",
    iconColor: "text-[var(--link)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    handle: "@xapparely",
    description:
      "Building in public, quick thoughts on AI, Red Teaming, and tech.",
    href: "https://x.com/xapparely",
    tag: "Social",
    iconColor: "text-[var(--ink)]",
    icon: (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="w-5 h-5 fill-current"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 sm:px-8 pt-14 sm:pt-20 pb-20">
      {/* Header */}
      <header className="rise read-panel p-6" style={{ "--d": "0ms" }}>
        <p className="font-mono text-xs text-[var(--muted)]">[Contact]</p>
        <h1 className="font-sans text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] mt-3">
          <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>contact
        </h1>
        <p className="font-sans text-sm sm:text-base text-[var(--muted)] mt-2 max-w-[58ch]">
          Reach out for collaborations, open-source work, or schedule a quick
          meeting.
        </p>
      </header>

      {/* Socials Section */}
      <section className="mt-12" aria-labelledby="socials-heading">
        <div
          className="rise flex items-center justify-between mb-5 font-mono text-xs text-[var(--muted)]"
          style={{ "--d": "40ms" }}
        >
          <h2 id="socials-heading" className="font-normal eyebrow-pill">
            [Socials]
          </h2>
          <span className="tabular-nums eyebrow-pill">
            [ {String(socialLinks.length).padStart(2, "0")} ]
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {socialLinks.map((social, idx) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rise surface-tile rounded-2xl p-6 flex flex-col justify-between hover:bg-[var(--tile-hover)] hover:scale-[0.985] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              style={{ "--d": `${70 + idx * 45}ms` }}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className={`shrink-0 ${social.iconColor}`}>
                      {social.icon}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-sans text-base font-medium tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--link)] transition-colors duration-200">
                        {social.name}
                      </h3>
                      <p className="font-mono text-xs text-[var(--muted)] mt-0.5 truncate">
                        {social.handle}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] text-[var(--muted)] shrink-0">
                    {social.tag}
                  </span>
                </div>

                <p className="font-sans text-sm text-[var(--muted)] leading-relaxed mt-4">
                  {social.description}
                </p>
              </div>

              <div className="pt-5 flex items-center justify-between font-mono text-xs text-[var(--muted)] group-hover:text-[var(--link)] transition-colors duration-200">
                <span>Visit link</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
