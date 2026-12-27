"use client";

import React, { useState, useEffect, useRef } from "react";

const LEVEL_CLASSES = [
  "bg-[#ebedf0] dark:bg-[#242424]",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];

export default function GithubActivity({ username = "Soumyabrataop" }) {
  const [contributions, setContributions] = useState([]);
  const [totalCount, setTotalCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchFailed, setFetchFailed] = useState(false);
  const [hoverData, setHoverData] = useState(null);
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchContributions() {
      setLoading(true);
      setFetchFailed(false);
      setTotalCount(null);
      setContributions([]);

      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
        );
        if (!res.ok) throw new Error("API request failed");
        const data = await res.json();

        if (cancelled) return;

        if (data && Array.isArray(data.contributions)) {
          setContributions(data.contributions);
          if (typeof data.total?.lastYear === "number") {
            setTotalCount(data.total.lastYear);
          } else {
            const sum = data.contributions.reduce(
              (acc, curr) => acc + (Number(curr.count) || 0),
              0
            );
            setTotalCount(sum);
          }
        } else {
          setFetchFailed(true);
        }
      } catch (err) {
        if (!cancelled) {
          console.warn("Failed to load GitHub activity:", err);
          setFetchFailed(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchContributions();

    return () => {
      cancelled = true;
    };
  }, [username]);

  useEffect(() => {
    if (!loading && scrollContainerRef.current && contributions.length > 0) {
      scrollContainerRef.current.scrollLeft =
        scrollContainerRef.current.scrollWidth;
    }
  }, [loading, contributions.length]);

  const getLevelClass = (level) => {
    if (level >= 1 && level <= 4) {
      return LEVEL_CLASSES[level];
    }
    return LEVEL_CLASSES[0];
  };

  const weeks = React.useMemo(() => {
    if (!contributions.length) return [];
    const cols = [];
    let currentWeek = [];

    contributions.forEach((day, idx) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || idx === contributions.length - 1) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    });
    return cols;
  }, [contributions]);

  return (
    <div
      className="surface-tile rounded-2xl p-5 sm:p-6 hover:!transform-none active:!transform-none"
      aria-label={`GitHub contribution heatmap for ${username}`}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 mb-5">
        <div className="min-w-0">
          <h3 className="font-sans text-base font-medium tracking-[-0.015em] text-[var(--ink)]">
            GitHub Activity (@{username})
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[var(--muted)] mt-0.5">
            Contributions across open-source repositories in the last year
          </p>
        </div>

        <p className="font-mono text-xs text-[var(--muted)] shrink-0">
          {loading ? (
            <span>Loading...</span>
          ) : (
            <>
              <span className="font-medium text-[var(--ink)] tabular-nums">
                {totalCount !== null ? totalCount.toLocaleString() : "—"}
              </span>{" "}
              in last year
            </>
          )}
        </p>
      </div>

      {/* Heatmap */}
      {loading ? (
        <div className="flex items-center justify-center h-28 font-mono text-xs text-[var(--muted)] animate-pulse">
          Loading contribution graph for @{username}...
        </div>
      ) : fetchFailed || contributions.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-2 h-28 text-center px-4">
          <p className="font-sans text-sm text-[var(--muted)]">
            Contribution data is unavailable right now.
          </p>
          <a
            href={`https://github.com/${username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[var(--link)] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--tile)] rounded-sm"
          >
            View @{username} on GitHub ↗
          </a>
        </div>
      ) : (
        <>
          <div
            ref={scrollContainerRef}
            className="w-full overflow-x-auto py-1 -my-1 scroll-smooth"
          >
            <div
              className="flex gap-1 w-max"
              role="img"
              aria-label={`${totalCount !== null ? totalCount.toLocaleString() : "GitHub"} contributions in the last year`}
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1">
                  {week.map((day, dIdx) => {
                    const label = `${day.count} contribution${day.count !== 1 ? "s" : ""} on ${day.date}`;
                    return (
                      <div
                        key={`${wIdx}-${dIdx}`}
                        title={label}
                        onMouseEnter={() => setHoverData(day)}
                        onMouseLeave={() => setHoverData(null)}
                        className={`w-3 h-3 rounded-[2.5px] transition-transform duration-150 hover:scale-125 ${getLevelClass(day.level)}`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-4 mt-2 text-xs text-[var(--muted)]">
            <div className="min-h-4 font-sans">
              {hoverData ? (
                <span className="font-mono text-[var(--ink)]">
                  <strong className="font-medium tabular-nums">
                    {hoverData.count}
                  </strong>{" "}
                  contribution{hoverData.count !== 1 ? "s" : ""} on{" "}
                  {hoverData.date}
                </span>
              ) : (
                <span>Hover over squares for details</span>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[11px]">
              <span>Less</span>
              {LEVEL_CLASSES.map((cls, idx) => (
                <div
                  key={idx}
                  className={`w-2.5 h-2.5 rounded-[2px] ${cls}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
