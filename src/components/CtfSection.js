import React from "react";
import { SiTryhackme, SiNotion, SiGithub } from "react-icons/si";

export const ctfWriteups = [
  {
    title: "Publisher Room",
    category: "TryHackMe",
    difficulty: "Medium Room",
    href: "https://app.notion.com/p/TryHackMe-Publisher-Room-2d4c8aaddc7380ff94bbf03a910ae404?source=copy_link",
    description:
      "Detailed walk-through covering initial recon, SPIP CMS exploitation, AppArmor restricted shell escape, and root privilege escalation.",
    actionText: "Read on Notion",
    icon: SiNotion,
  },
  {
    title: "Advent of Cyber 2025 - Side Quest 3",
    category: "TryHackMe / AoC",
    difficulty: "Hard Challenge",
    href: "https://app.notion.com/p/TryHackMe-Side-Quest-3-Solution-Advent-of-Cyber-2025-2d3c8aaddc738032ac42f4f2f9b29407?source=copy_link",
    description:
      "Step-by-step walkthrough and technical solution for the advanced Side Quest 3 challenge in TryHackMe's Advent of Cyber 2025.",
    actionText: "Read on Notion",
    icon: SiNotion,
  },
  {
    title: "Hacker Holidays 2026 Writeups",
    category: "CTF Repository",
    difficulty: "Event Series",
    href: "https://github.com/Soumyabrataop/thm-hh/tree/main",
    description:
      "Comprehensive repository of writeups, exploit scripts, and methodology notes for the TryHackMe Hacker Holidays event challenges.",
    actionText: "View on GitHub",
    icon: SiGithub,
  },
];

export default function CtfSection({ onTileEnter, onTileLeave }) {
  return (
    <section
      id="ctf"
      aria-labelledby="ctf-heading"
      className="pt-4 pb-16 scroll-mt-32"
    >
      <div className="read-panel px-5 py-4 mb-5">
        <div className="mb-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 font-mono text-[11px] font-medium text-red-700 dark:bg-red-500/15 dark:text-red-300">
            <SiTryhackme className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Red Teaming &amp; Security</span>
          </span>
        </div>
        <h2
          id="ctf-heading"
          className="font-sans text-xl sm:text-2xl font-semibold tracking-[-0.025em] leading-tight text-[var(--ink)]"
        >
          <span className="text-[#6d28d9] dark:text-zinc-400">a:</span>ctf
        </h2>
        <p className="mt-1 font-sans text-sm text-[var(--muted)] max-w-[56ch]">
          Documented solutions, offensive security methodologies, and TryHackMe room walkthroughs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ctfWriteups.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(e) =>
                onTileEnter?.({ label: "CTFs", color: "#b91c1c" }, e)
              }
              onMouseLeave={() => onTileLeave?.()}
              className="group surface-tile flex flex-col justify-between p-6 rounded-2xl hover:bg-[var(--tile-hover)] hover:scale-[0.985] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 font-mono text-[11px] text-[var(--muted)]">
                  <span>{item.category}</span>
                  <span className="whitespace-nowrap shrink-0">
                    {item.difficulty}
                  </span>
                </div>

                <h3 className="font-sans text-[15px] sm:text-base font-semibold leading-snug tracking-[-0.015em] text-[var(--ink)] group-hover:text-red-700 dark:group-hover:text-red-300 transition-colors duration-200">
                  {item.title}
                </h3>

                <p className="mt-2.5 font-sans text-sm text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between font-mono text-xs text-[var(--muted)] group-hover:text-[var(--ink)] transition-colors">
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.actionText}</span>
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
