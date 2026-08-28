"use client";

import { passportCountries, passportSpreads } from "@/data/passport";
import { IntroPage } from "./IntroPage";
import { CountryIndexPage } from "./CountryIndexPage";
import { CountryPage } from "./CountryPage";
import { FinalSummaryPage } from "./FinalSummaryPage";
import { NextEntryPage } from "./NextEntryPage";
import { cn } from "@/lib/utils";

interface PassportSpreadProps {
  spreadIndex: number;
  onSelectCountry: (index: number) => void;
  activeCountryIndex: number | null;
  className?: string;
}

export function PassportSpreadView({
  spreadIndex,
  onSelectCountry,
  activeCountryIndex,
  className,
}: PassportSpreadProps) {
  const spread = passportSpreads[spreadIndex];
  if (!spread) return null;

  let left: React.ReactNode;
  let right: React.ReactNode;

  if (spread.kind === "intro") {
    left = <IntroPage side="left" />;
    right = (
      <CountryIndexPage
        side="right"
        onSelectCountry={onSelectCountry}
        activeCountryIndex={activeCountryIndex}
      />
    );
  } else if (spread.kind === "final") {
    left = <FinalSummaryPage side="left" />;
    right = <NextEntryPage side="right" />;
  } else {
    const [a, b] = spread.countryIndices ?? [0, 0];
    left = <CountryPage country={passportCountries[a]!} side="left" />;
    right =
      a === b ? (
        <div className="passport-page passport-page--blank" aria-hidden />
      ) : (
        <CountryPage country={passportCountries[b]!} side="right" />
      );
  }

  return (
    <div className={cn("passport-spread", className)}>
      <div className="passport-spread-edge passport-spread-edge--left" aria-hidden />
      <div className="passport-page-shell">{left}</div>
      <div className="passport-gutter" aria-hidden />
      <div className="passport-page-shell">{right}</div>
      <div className="passport-spread-edge passport-spread-edge--right" aria-hidden />
    </div>
  );
}

interface MobilePageProps {
  pageIndex: number;
  onSelectCountry: (index: number) => void;
  activeCountryIndex: number | null;
}

export function PassportMobilePage({
  pageIndex,
  onSelectCountry,
  activeCountryIndex,
}: MobilePageProps) {
  if (pageIndex === 0) return <IntroPage side="single" />;
  if (pageIndex === 1) {
    return (
      <CountryIndexPage
        side="single"
        onSelectCountry={onSelectCountry}
        activeCountryIndex={activeCountryIndex}
      />
    );
  }
  const countryStart = 2;
  const countryEnd = countryStart + passportCountries.length;
  if (pageIndex >= countryStart && pageIndex < countryEnd) {
    const idx = pageIndex - countryStart;
    return (
      <CountryPage country={passportCountries[idx]!} side="single" />
    );
  }
  if (pageIndex === countryEnd) return <FinalSummaryPage side="single" />;
  return <NextEntryPage side="single" />;
}
