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
        className="nav-pill pointer-events-auto max-w-5xl mx-auto min-h-12 py-2 sm:py-0 sm:h-12 px-4 sm:px-5 rounded-2xl sm:rounded-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4 transition-colors duration-200"
      >
        <Link
          href="/"
          aria-current={pathname === "/" ? "page" : undefined}
          className="tap-expand text-[13px] sm:text-sm font-medium tracking-[-0.02em] text-[var(--ink)] whitespace-nowrap hover:opacity-75 transition-opacity rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
        >
          Soumyabrata Mukherjee
        </Link>

        <div className="contents sm:flex sm:items-center sm:gap-4">
        <div className="order-last w-full flex items-center justify-between sm:order-none sm:w-auto sm:gap-4 pt-1.5 sm:pt-0 border-t border-[var(--ink)]/10 sm:border-0 mt-1.5 sm:mt-0">
          {navLinks.map(({ href, label, type }) => {
            if (type === "download") {
              return (
                <a
                  key={href}
                  href={href}
                  download="Soumyabrata-Mukherjee-Resume.pdf"
                  aria-label="Download Resume (PDF)"
                  className="tap-expand text-[12px] sm:text-sm whitespace-nowrap text-[var(--muted)] hover:text-[var(--ink)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--link)] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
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
          </div>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
