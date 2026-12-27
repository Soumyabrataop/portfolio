import Link from "next/link";
import { CAL_URL } from "@/components/siteConfig";

export default function Footer() {
  const hasCal = Boolean(CAL_URL);

  return (
    <footer className="mt-auto w-full pt-24 pb-16 px-6 sm:px-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
      <div
        aria-label="11"
        className="group select-none inline-flex items-end gap-2.5 sm:gap-3 opacity-90 hover:opacity-100 transition-opacity duration-300"
      >
        <span
          aria-hidden="true"
          className="font-sans font-semibold text-[76px] sm:text-[96px] leading-[0.82] tracking-[-0.09em] text-[var(--ink)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5"
        >
          1
        </span>
        <span
          aria-hidden="true"
          className="w-1.5 h-1.5 rounded-full bg-[#9a63f8] dark:bg-[#c084fc] mb-2.5 transition-transform duration-300 group-hover:scale-125"
        />
        <span
          aria-hidden="true"
          className="font-sans font-semibold text-[76px] sm:text-[96px] leading-[0.82] tracking-[-0.09em] text-[var(--ink)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
        >
          1
        </span>
      </div>

      {hasCal ? (
        <a
          href={CAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-[transform,background-color] duration-200 hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          Hire Me
        </a>
      ) : (
        <Link
          href="/services"
          className="inline-flex items-center justify-center rounded-full bg-[var(--cta-bg)] px-5 py-2.5 font-sans text-sm font-medium text-[var(--cta-ink)] transition-[transform,background-color] duration-200 hover:bg-[var(--cta-hover)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          Hire Me
        </Link>
      )}
    </footer>
  );
}
