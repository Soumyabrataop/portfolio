"use client";

import { useEffect, useState } from "react";

export default function ApparelyPreloader() {
  const [phase, setPhase] = useState("showing"); // "showing" | "fading" | "done"

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("done");
      return;
    }

    const fadeTimer = window.setTimeout(() => setPhase("fading"), 1020);
    const doneTimer = window.setTimeout(() => setPhase("done"), 1580);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      data-banna-skip=""
      aria-hidden="true"
      className={`fixed inset-0 z-[120] overflow-hidden flex items-center justify-center transition-[opacity,transform] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "fading"
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      <img
        src="/sky-bg.webp"
        alt=""
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-bottom dark:hidden"
      />
      <img
        src="/sky-bg-dark.webp"
        alt=""
        decoding="async"
        className="hidden dark:block absolute inset-0 w-full h-full object-cover object-bottom"
      />
      <img
        src="/a-mark.png"
        alt=""
        className="a-spin-once relative z-10 w-16 h-16 sm:w-20 sm:h-20 object-contain select-none dark:invert"
      />
    </div>
  );
}
