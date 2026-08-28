"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, List, Map, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PassportNavigation } from "./usePassportNavigation";

interface PassportControlsProps {
  nav: PassportNavigation;
  className?: string;
}

export function PassportControls({ nav, className }: PassportControlsProps) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const bump = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), 2800);
    };
    bump();
    window.addEventListener("mousemove", bump);
    window.addEventListener("keydown", bump);
    window.addEventListener("touchstart", bump);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", bump);
      window.removeEventListener("keydown", bump);
      window.removeEventListener("touchstart", bump);
    };
  }, []);

  return (
    <div
      className={cn(
        "passport-controls",
        idle && "passport-controls--idle",
        className
      )}
    >
      <div className="passport-controls-top">
        <button
          type="button"
          className="passport-ctrl"
          onClick={() => nav.setIndexOpen(true)}
          aria-label="Open country index"
        >
          <List size={16} aria-hidden />
          <span>Index</span>
        </button>
        <button
          type="button"
          className="passport-ctrl"
          onClick={() => nav.setTimelineOpen((v) => !v)}
          aria-pressed={nav.timelineOpen}
          aria-label="Toggle timeline"
        >
          <Map size={16} aria-hidden />
          <span>Timeline</span>
        </button>
        <button
          type="button"
          className="passport-ctrl passport-ctrl--close"
          onClick={nav.close}
          aria-label="Close passport"
        >
          <X size={16} aria-hidden />
          <span>Close</span>
        </button>
      </div>

      <div className="passport-controls-bottom">
        <button
          type="button"
          className="passport-ctrl passport-ctrl--nav"
          onClick={nav.goPrev}
          disabled={!nav.canGoPrev || nav.isAnimating}
          aria-label="Previous page"
        >
          <ChevronLeft size={18} aria-hidden />
          <span>Prev</span>
        </button>

        <p className="passport-page-indicator" aria-live="polite">
          {nav.pageLabel}
        </p>

        <button
          type="button"
          className="passport-ctrl passport-ctrl--nav"
          onClick={nav.goNext}
          disabled={!nav.canGoNext || nav.isAnimating}
          aria-label="Next page"
        >
          <span>Next</span>
          <ChevronRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}
