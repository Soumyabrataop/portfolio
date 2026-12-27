import { CAL_URL } from "@/components/siteConfig";

export default function HireButton({ className = "" }) {
  return (
    <a
      href={CAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`chip inline-flex items-center justify-center px-5 py-2.5 font-sans text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${className}`}
    >
      Hire Me
    </a>
  );
}
