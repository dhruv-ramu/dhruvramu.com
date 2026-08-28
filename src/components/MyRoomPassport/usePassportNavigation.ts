"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import {
  getPassportCountryIndex,
  passportCountries,
  passportSpreads,
} from "@/data/passport";

export type PassportMode = "desktop" | "mobile";

export interface PassportNavigationState {
  isOpen: boolean;
  spreadIndex: number;
  /** Linear page within mobile sequence: 0=intro, 1=index, 2..=countries, then summary, next */
  mobilePageIndex: number;
  direction: 1 | -1;
  isAnimating: boolean;
  indexOpen: boolean;
  timelineOpen: boolean;
  mode: PassportMode;
  activeCountryIndex: number | null;
}

const MOBILE_PAGE_COUNT =
  2 + passportCountries.length + 2; /* intro, index, countries, summary, next */

function getMode(): PassportMode {
  if (typeof window === "undefined") return "desktop";
  return window.matchMedia("(max-width: 768px)").matches ? "mobile" : "desktop";
}

function countryIndexFromSpread(spreadIndex: number): number | null {
  const spread = passportSpreads[spreadIndex];
  if (!spread || spread.kind !== "countries" || !spread.countryIndices) {
    return null;
  }
  return spread.countryIndices[0];
}

function spreadIndexFromCountry(countryIndex: number): number {
  // spreads[0] = intro; then pairs
  return 1 + Math.floor(countryIndex / 2);
}

function mobilePageFromCountry(countryIndex: number): number {
  return 2 + countryIndex;
}

export function usePassportNavigation() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [timelineOpen, setTimelineOpen] = useState(false);
  const [mode, setMode] = useState<PassportMode>("desktop");
  const animTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const update = () => setMode(getMode());
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    return () => {
      if (animTimer.current) clearTimeout(animTimer.current);
    };
  }, []);

  const maxSpread = passportSpreads.length - 1;
  const maxMobile = MOBILE_PAGE_COUNT - 1;

  const activeCountryIndex = useMemo(() => {
    if (mode === "mobile") {
      if (mobilePageIndex < 2) return null;
      if (mobilePageIndex >= 2 + passportCountries.length) return null;
      return mobilePageIndex - 2;
    }
    return countryIndexFromSpread(spreadIndex);
  }, [mode, mobilePageIndex, spreadIndex]);

  const beginAnim = useCallback(
    (dir: 1 | -1, apply: () => void) => {
      if (isAnimating) return;
      setDirection(dir);
      setIsAnimating(true);
      apply();
      const ms = prefersReducedMotion ? 120 : 520;
      if (animTimer.current) clearTimeout(animTimer.current);
      animTimer.current = setTimeout(() => setIsAnimating(false), ms);
    },
    [isAnimating, prefersReducedMotion]
  );

  const open = useCallback((from?: HTMLElement | null) => {
    returnFocusRef.current = from ?? (document.activeElement as HTMLElement);
    setIsOpen(true);
    setSpreadIndex(0);
    setMobilePageIndex(0);
    setIndexOpen(false);
    setTimelineOpen(false);
    setDirection(1);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setIndexOpen(false);
    setTimelineOpen(false);
    requestAnimationFrame(() => {
      returnFocusRef.current?.focus?.();
    });
  }, []);

  const goNext = useCallback(() => {
    beginAnim(1, () => {
      if (mode === "mobile") {
        setMobilePageIndex((i) => Math.min(i + 1, maxMobile));
      } else {
        setSpreadIndex((i) => Math.min(i + 1, maxSpread));
      }
    });
  }, [beginAnim, mode, maxMobile, maxSpread]);

  const goPrev = useCallback(() => {
    beginAnim(-1, () => {
      if (mode === "mobile") {
        setMobilePageIndex((i) => Math.max(i - 1, 0));
      } else {
        setSpreadIndex((i) => Math.max(i - 1, 0));
      }
    });
  }, [beginAnim, mode]);

  const goToCountry = useCallback(
    (countryIndex: number) => {
      const clamped = Math.max(
        0,
        Math.min(countryIndex, passportCountries.length - 1)
      );
      const current =
        mode === "mobile"
          ? mobilePageIndex >= 2 &&
            mobilePageIndex < 2 + passportCountries.length
            ? mobilePageIndex - 2
            : -1
          : (countryIndexFromSpread(spreadIndex) ?? -1);
      const dir: 1 | -1 = clamped >= current ? 1 : -1;
      beginAnim(dir, () => {
        if (mode === "mobile") {
          setMobilePageIndex(mobilePageFromCountry(clamped));
        } else {
          setSpreadIndex(spreadIndexFromCountry(clamped));
        }
        setIndexOpen(false);
      });
    },
    [beginAnim, mode, mobilePageIndex, spreadIndex]
  );

  const goToCountryById = useCallback(
    (id: string) => {
      const idx = getPassportCountryIndex(id);
      if (idx >= 0) goToCountry(idx);
    },
    [goToCountry]
  );

  const goToIntro = useCallback(() => {
    beginAnim(-1, () => {
      setSpreadIndex(0);
      setMobilePageIndex(0);
      setIndexOpen(false);
    });
  }, [beginAnim]);

  const goToFinal = useCallback(() => {
    beginAnim(1, () => {
      setSpreadIndex(maxSpread);
      setMobilePageIndex(maxMobile);
      setIndexOpen(false);
    });
  }, [beginAnim, maxSpread, maxMobile]);

  const canGoPrev =
    mode === "mobile" ? mobilePageIndex > 0 : spreadIndex > 0;
  const canGoNext =
    mode === "mobile"
      ? mobilePageIndex < maxMobile
      : spreadIndex < maxSpread;

  const pageLabel = useMemo(() => {
    const total = String(passportCountries.length).padStart(2, "0");
    if (mode === "mobile") {
      if (mobilePageIndex === 0) return "Intro";
      if (mobilePageIndex === 1) return "Index";
      if (mobilePageIndex >= 2 + passportCountries.length) {
        return mobilePageIndex === maxMobile ? "Next" : "Summary";
      }
      return `${String(mobilePageIndex - 1).padStart(2, "0")} / ${total}`;
    }
    const spread = passportSpreads[spreadIndex];
    if (!spread) return "";
    if (spread.kind === "intro") return "Intro";
    if (spread.kind === "final") return "End";
    const [a] = spread.countryIndices ?? [0, 0];
    return `${String(a + 1).padStart(2, "0")} / ${total}`;
  }, [mode, mobilePageIndex, spreadIndex, maxMobile]);

  return {
    isOpen,
    spreadIndex,
    mobilePageIndex,
    direction,
    isAnimating,
    indexOpen,
    timelineOpen,
    mode,
    activeCountryIndex,
    prefersReducedMotion: !!prefersReducedMotion,
    canGoPrev,
    canGoNext,
    pageLabel,
    maxSpread,
    mobilePageCount: MOBILE_PAGE_COUNT,
    open,
    close,
    goNext,
    goPrev,
    goToCountry,
    goToCountryById,
    goToIntro,
    goToFinal,
    setIndexOpen,
    setTimelineOpen,
    returnFocusRef,
  };
}

export type PassportNavigation = ReturnType<typeof usePassportNavigation>;
