"use client";

import { passportStats } from "@/data/passport";
import { cn } from "@/lib/utils";

interface FinalSummaryPageProps {
  className?: string;
  side?: "left" | "right" | "single";
}

export function FinalSummaryPage({
  className,
  side = "left",
}: FinalSummaryPageProps) {
  return (
    <article
      className={cn("passport-page passport-page--summary", className)}
      data-side={side}
      aria-label="Travel summary"
    >
      <p className="passport-meta-label">Summary</p>
      <h2 className="passport-summary-title">So far</h2>

      <dl className="passport-summary-grid">
        <div>
          <dt>Countries</dt>
          <dd>{passportStats.countries}</dd>
        </div>
        <div>
          <dt>Cities</dt>
          <dd>{passportStats.citiesLabel}</dd>
        </div>
        <div>
          <dt>Continents</dt>
          <dd>{passportStats.continents}</dd>
        </div>
        <div>
          <dt>Years</dt>
          <dd>{passportStats.yearsLabel}</dd>
        </div>
      </dl>

      <div className="passport-summary-map" aria-hidden>
        <svg viewBox="0 0 220 110" className="passport-summary-svg">
          <ellipse cx="110" cy="55" rx="95" ry="42" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <path
            d="M30 60 C50 40 70 70 95 52 C120 34 140 68 190 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 3"
            opacity="0.55"
          />
          {[
            [40, 58],
            [72, 48],
            [110, 52],
            [148, 44],
            [178, 50],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="currentColor" opacity="0.45" />
          ))}
        </svg>
        <p className="passport-summary-map-label">Route pattern — Phase 2</p>
      </div>

      <footer className="passport-page-footer">
        <span className="passport-page-number">∞</span>
        <span />
      </footer>
    </article>
  );
}
