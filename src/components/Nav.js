"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { href: "/work", label: "Work", type: "link" },
  { href: "/services", label: "Services", type: "link" },
  {
    href: "/Soumyabrata-Mukherjee-Resume.pdf",
    label: "Resume",
    type: "download",
  },
  { href: "/about", label: "About", type: "link" },
  { href: "/projects", label: "Projects", type: "link" },
  { href: "/contact", label: "Contact", type: "link" },
];

export default function Nav() {
  const pathname = usePathname() || "";

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
      <nav
        aria-label="Primary"
        className="nav-pill pointer-events-auto max-w-5xl mx-auto h-12 px-3.5 sm:px-5 rounded-full flex items-center justify-between gap-2 sm:gap-4 transition-colors duration-200"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="tap-expand text-[13px] sm:text-sm font-medium tracking-[-0.02em] text-[var(--ink)] whitespace-nowrap hover:opacity-75 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          <span className="hidden sm:inline">Soumyabrata Mukherjee</span>
          <span className="hidden min-[440px]:inline sm:hidden">Soumyabrata</span>
          <span className="min-[440px]:hidden">SM</span>
        </Link>

        <div className="flex items-center gap-2.5 sm:gap-4">
          {navLinks.map(({ href, label, type }) => {
            if (type === "download") {
              return (
                <a
                  key={href}
                  href={href}
                  download="Soumyabrata-Mukherjee-Resume.pdf"
                  aria-label="Download Resume (PDF)"
                  className="tap-expand hidden min-[480px]:inline text-[11px] sm:text-sm whitespace-nowrap text-[var(--muted)] hover:text-[var(--ink)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  {label}
                </a>
              );
            }

            const isActive = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`tap-expand text-[11px] sm:text-sm whitespace-nowrap transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  isActive
                    ? "text-[var(--ink)] font-medium underline decoration-[var(--ink)] decoration-1 underline-offset-[5px]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
