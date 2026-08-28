"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { passportCountries } from "@/data/passport";
import type { PassportNavigation } from "./usePassportNavigation";
import { PassportSpreadView, PassportMobilePage } from "./PassportSpread";
import { PassportControls } from "./PassportControls";
import { PassportIndexPanel } from "./PassportIndexPanel";
import { PassportTimeline } from "./PassportTimeline";

interface PassportReaderProps {
  nav: PassportNavigation;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function PassportReader({ nav }: PassportReaderProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!nav.isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });
    return () => {
      document.body.style.overflow = prev;
    };
  }, [nav.isOpen]);

  useEffect(() => {
    if (!nav.isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (nav.indexOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        nav.close();
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        nav.goNext();
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        nav.goPrev();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nav]);

  // Focus trap
  useEffect(() => {
    if (!nav.isOpen) return;
    const root = dialogRef.current;
    if (!root) return;

    const onTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = root.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    root.addEventListener("keydown", onTab);
    return () => root.removeEventListener("keydown", onTab);
  }, [nav.isOpen, nav.indexOpen]);

  const announce =
    nav.activeCountryIndex != null
      ? `${passportCountries[nav.activeCountryIndex]?.name}, ${passportCountries[nav.activeCountryIndex]?.dateLabel}`
      : nav.pageLabel;

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start == null || end == null) return;
    const delta = end - start;
    if (Math.abs(delta) < 56) return;
    if (delta < 0) nav.goNext();
    else nav.goPrev();
  };

  return (
    <AnimatePresence>
      {nav.isOpen && (
        <motion.div
          ref={dialogRef}
          className="passport-reader"
          role="dialog"
          aria-modal="true"
          aria-label="Travel passport"
          tabIndex={-1}
          initial={nav.prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={nav.prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          <div className="passport-reader-veil" aria-hidden />

          <PassportControls nav={nav} />

          <div
            className="passport-reader-stage"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence mode="wait" custom={nav.direction}>
              <motion.div
                key={
                  nav.mode === "mobile"
                    ? `m-${nav.mobilePageIndex}`
                    : `s-${nav.spreadIndex}`
                }
                className="passport-reader-book"
                custom={nav.direction}
                initial={
                  nav.prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: nav.direction * 36,
                        rotateY: nav.direction * -6,
                      }
                }
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={
                  nav.prefersReducedMotion
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: nav.direction * -28,
                        rotateY: nav.direction * 5,
                      }
                }
                transition={{ duration: 0.48, ease }}
                style={{ transformPerspective: 1200 }}
              >
                {nav.mode === "mobile" ? (
                  <div className="passport-mobile-sheet">
                    <PassportMobilePage
                      pageIndex={nav.mobilePageIndex}
                      onSelectCountry={nav.goToCountry}
                      activeCountryIndex={nav.activeCountryIndex}
                    />
                  </div>
                ) : (
                  <PassportSpreadView
                    spreadIndex={nav.spreadIndex}
                    onSelectCountry={nav.goToCountry}
                    activeCountryIndex={nav.activeCountryIndex}
                  />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Corner flip hit areas — desktop */}
            {nav.mode === "desktop" && (
              <>
                <button
                  type="button"
                  className="passport-corner passport-corner--prev"
                  onClick={nav.goPrev}
                  disabled={!nav.canGoPrev || nav.isAnimating}
                  aria-label="Previous spread"
                />
                <button
                  type="button"
                  className="passport-corner passport-corner--next"
                  onClick={nav.goNext}
                  disabled={!nav.canGoNext || nav.isAnimating}
                  aria-label="Next spread"
                />
              </>
            )}
          </div>

          <PassportTimeline
            open={nav.timelineOpen || nav.mode === "desktop"}
            activeCountryIndex={nav.activeCountryIndex}
            onSelect={nav.goToCountry}
            className={
              nav.mode === "mobile" && !nav.timelineOpen
                ? "passport-timeline--hidden"
                : undefined
            }
          />

          <PassportIndexPanel
            open={nav.indexOpen}
            onClose={() => nav.setIndexOpen(false)}
            onSelect={nav.goToCountry}
            activeCountryIndex={nav.activeCountryIndex}
            reducedMotion={nav.prefersReducedMotion}
          />

          <p className="sr-only" aria-live="polite">
            {announce}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
