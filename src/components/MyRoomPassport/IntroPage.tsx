"use client";

import { passportStats } from "@/data/passport";
import { PassportStamp } from "./PassportStamp";
import { cn } from "@/lib/utils";

interface IntroPageProps {
  className?: string;
  side?: "left" | "right" | "single";
}

export function IntroPage({ className, side = "left" }: IntroPageProps) {
  return (
    <article
      className={cn("passport-page passport-page--intro", className)}
      data-side={side}
      aria-label="Passport introduction"
    >
      <p className="passport-meta-label">Personal record</p>
      <div className="passport-intro-monogram" aria-hidden>
        D.R.
      </div>
      <h2 className="passport-intro-title">Places visited</h2>
      <p className="passport-intro-subtitle">
        A record of where I went, what I saw, and what I still remember.
      </p>

      <dl className="passport-intro-stats">
        <div>
          <dt>Places visited</dt>
          <dd>{passportStats.countries}</dd>
        </div>
        <div>
          <dt>Continents</dt>
          <dd>{passportStats.continents}</dd>
        </div>
        <div>
          <dt>First recorded trip</dt>
          <dd>{passportStats.firstTripLabel}</dd>
        </div>
        <div>
          <dt>Most recent trip</dt>
          <dd>{passportStats.mostRecentLabel}</dd>
        </div>
      </dl>

      <div className="passport-intro-mrz" aria-hidden>
        <span>P&lt;DRRAMU&lt;&lt;DHRUV&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span>
        <span>X00000000&lt;0DRR0000000&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span>
      </div>

      <PassportStamp code="DR" label="HOLDER" className="passport-intro-stamp" />

      <footer className="passport-page-footer">
        <span className="passport-page-number">i</span>
        <span />
      </footer>
    </article>
  );
}
