"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import ProjectsPreview, { featuredProjects } from "./ProjectsPreview";
import BlogsSection, { blogPosts } from "./BlogsSection";
import CtfSection, { ctfWriteups } from "./CtfSection";

const TABS = [
  { id: "projects", label: "Projects", count: featuredProjects.length },
  { id: "writing", label: "Writing", count: blogPosts.length },
  { id: "ctfs", label: "CTFs", count: ctfWriteups.length },
];

export default function WorkShowcase() {
  const [activeTab, setActiveTab] = useState("projects");
  const [canShowPill, setCanShowPill] = useState(false);
  const [pill, setPill] = useState({
    visible: false,
    label: "",
    color: "#27272a",
  });
  const [pillWidth, setPillWidth] = useState(null);

  const tabRefs = useRef([]);
  const pillRef = useRef(null);
  const measureRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateCapability = () => {
      setCanShowPill(pointerQuery.matches && !motionQuery.matches);
    };

    updateCapability();
    pointerQuery.addEventListener?.("change", updateCapability);
    motionQuery.addEventListener?.("change", updateCapability);
    return () => {
      pointerQuery.removeEventListener?.("change", updateCapability);
      motionQuery.removeEventListener?.("change", updateCapability);
    };
  }, []);

  useEffect(() => {
    if (!canShowPill || !pill.visible) return;

    const handlePointerMove = (e) => {
      if (pillRef.current) {
        pillRef.current.style.transform = `translate3d(${e.clientX + 14}px, ${e.clientY + 14}px, 0)`;
      }
    };

    const handleScroll = () => {
      setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [canShowPill, pill.visible]);

  useEffect(() => {
    if (!measureRef.current || !pill.label) return;
    setPillWidth(Math.ceil(measureRef.current.getBoundingClientRect().width) + 26);
  }, [pill.label]);

  const handleTileEnter = useCallback(
    ({ label, color }, event) => {
      if (!canShowPill) return;
      if (pillRef.current && event) {
        pillRef.current.style.transform = `translate3d(${event.clientX + 14}px, ${event.clientY + 14}px, 0)`;
      }
      setPill({ visible: true, label, color });
    },
    [canShowPill]
  );

  const handleTileLeave = useCallback(() => {
    setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  }, []);

  const handleSelectTab = useCallback((tabId) => {
    setActiveTab(tabId);
    setPill((prev) => (prev.visible ? { ...prev, visible: false } : prev));
  }, []);

  const handleTabKeyDown = (event, index) => {
    let nextIndex = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    if (event.key === "ArrowLeft")
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = TABS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      handleSelectTab(TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeMeta = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <div id="work" className="max-w-5xl mx-auto px-6 sm:px-8 scroll-mt-14">
      {/* Borderless opaque sticky toolbar flush beneath Nav (h-14) */}
      <div className="toolbar-pill sticky top-[68px] z-30 rounded-full px-3 py-2.5 my-2">
        <div className="flex items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter portfolio work"
            className="flex items-center gap-2 sm:gap-3"
          >
            {TABS.map((tab, index) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="work-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleSelectTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`tap-expand font-mono text-xs whitespace-nowrap rounded-full px-3 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
                    isActive
                      ? "bg-[var(--cta-bg)] text-[var(--cta-ink)] font-medium"
                      : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--tile)]"
                  }`}
                >
                  <span aria-hidden="true">[</span>
                  {tab.label}
                  <span aria-hidden="true">]</span>
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
              [ {activeMeta.count} ]
            </span>
            <Link
              href="/projects"
              className="tap-expand font-mono text-xs text-[var(--muted)] hover:text-[var(--ink)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
            >
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Active tab panel with crisp swap animation */}
      <div
        key={activeTab}
        id="work-panel"
        role="tabpanel"
        aria-labelledby={`tab-${activeTab}`}
        className="rise"
        style={{ "--d": "0ms", animationDuration: "0.32s" }}
        onMouseLeave={handleTileLeave}
      >
        {activeTab === "projects" && (
          <ProjectsPreview
            onTileEnter={handleTileEnter}
            onTileLeave={handleTileLeave}
          />
        )}
        {activeTab === "writing" && (
          <BlogsSection
            onTileEnter={handleTileEnter}
            onTileLeave={handleTileLeave}
          />
        )}
        {activeTab === "ctfs" && (
          <CtfSection
            onTileEnter={handleTileEnter}
            onTileLeave={handleTileLeave}
          />
        )}
      </div>

      {/* Desktop fine-pointer morphing teardrop cursor-label pill */}
      {canShowPill && (
        <>
          <span
            ref={measureRef}
            aria-hidden="true"
            className="fixed pointer-events-none font-mono text-[11px] font-medium whitespace-nowrap invisible"
            style={{ top: -9999, left: -9999 }}
          >
            {pill.label}
          </span>
          <div
            ref={pillRef}
            aria-hidden="true"
            className="fixed top-0 left-0 z-50 pointer-events-none"
            style={{
              opacity: pill.visible ? 1 : 0,
              willChange: "transform, opacity",
              transition: "opacity 160ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div
              className="overflow-hidden rounded-[0_16px_16px_14px] py-1.5 px-3 font-mono text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_20px_-6px_rgba(0,0,0,0.32)]"
              style={{
                backgroundColor: pill.color,
                width: pillWidth ? `${pillWidth}px` : "auto",
                transition:
                  "width 240ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {pill.label}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
