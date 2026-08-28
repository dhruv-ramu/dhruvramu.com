"use client";

import type { PassportCountry } from "@/data/passport-types";
import { PassportFlag } from "./PassportFlag";
import { CountryVisual } from "./CountryVisual";
import { cn } from "@/lib/utils";

interface CountryPageProps {
  country: PassportCountry;
  side?: "left" | "right" | "single";
  className?: string;
}

export function CountryPage({
  country,
  side = "single",
  className,
}: CountryPageProps) {
  const pageNo = String(country.pageNumber ?? 0).padStart(2, "0");

  return (
    <article
      className={cn("passport-page passport-page--country", className)}
      data-side={side}
      aria-label={`${country.name}, page ${pageNo}`}
    >
      <header className="passport-country-header">
        <div className="passport-country-meta">
          <span className="passport-meta-label">
            {country.tripGroup ?? "Entry"}
          </span>
          <span className="passport-meta-date">{country.dateLabel}</span>
        </div>
        <div className="passport-country-title-row">
          <h2 className="passport-country-name">{country.name}</h2>
          <PassportFlag isoCode={country.isoCode} alt={country.flagAlt} size="md" />
        </div>
        {country.coordinates && (
          <p className="passport-coords">{country.coordinates}</p>
        )}
      </header>

      <CountryVisual country={country} />

      <div className="passport-country-body">
        <section className="passport-field">
          <h3 className="passport-field-label">Where</h3>
          <p className="passport-field-value">{country.places.join(" · ")}</p>
        </section>
        <section className="passport-field">
          <h3 className="passport-field-label">Field note</h3>
          <p className="passport-field-value">{country.fieldNote}</p>
        </section>
        <section className="passport-field">
          <h3 className="passport-field-label">What stayed</h3>
          <p className="passport-field-value passport-field-value--italic">
            {country.whatStayed}
          </p>
        </section>
      </div>

      <footer className="passport-page-footer">
        <span className="passport-page-number" aria-hidden>
          {side === "left" ? pageNo : ""}
        </span>
        <span className="passport-page-number passport-page-number--right" aria-hidden>
          {side !== "left" ? pageNo : ""}
        </span>
      </footer>
    </article>
  );
}
