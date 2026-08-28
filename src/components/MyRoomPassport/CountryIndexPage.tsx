"use client";

import { passportCountries } from "@/data/passport";
import { cn } from "@/lib/utils";

interface CountryIndexPageProps {
  className?: string;
  side?: "left" | "right" | "single";
  onSelectCountry?: (index: number) => void;
  activeCountryIndex?: number | null;
}

export function CountryIndexPage({
  className,
  side = "right",
  onSelectCountry,
  activeCountryIndex,
}: CountryIndexPageProps) {
  return (
    <article
      className={cn("passport-page passport-page--index", className)}
      data-side={side}
      aria-label="Country index"
    >
      <header className="passport-index-header">
        <h2 className="passport-index-title">Country index</h2>
        <p className="passport-meta-label">{passportCountries.length} entries</p>
      </header>

      <ol className="passport-index-list">
        {passportCountries.map((country, i) => {
          const active = activeCountryIndex === i;
          return (
            <li key={country.id}>
              <button
                type="button"
                className={cn(
                  "passport-index-row",
                  active && "passport-index-row--active"
                )}
                onClick={() => onSelectCountry?.(i)}
                aria-current={active ? "page" : undefined}
              >
                <span className="passport-index-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="passport-index-name">{country.name}</span>
                <span className="passport-index-date">{country.dateLabel}</span>
                <span className="passport-index-page">
                  p.{String(country.pageNumber).padStart(2, "0")}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <footer className="passport-page-footer">
        <span />
        <span className="passport-page-number">ii</span>
      </footer>
    </article>
  );
}
