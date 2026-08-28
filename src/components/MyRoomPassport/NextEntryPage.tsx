"use client";

import { PassportStamp } from "./PassportStamp";
import { cn } from "@/lib/utils";

interface NextEntryPageProps {
  className?: string;
  side?: "left" | "right" | "single";
}

export function NextEntryPage({
  className,
  side = "right",
}: NextEntryPageProps) {
  return (
    <article
      className={cn("passport-page passport-page--next", className)}
      data-side={side}
      aria-label="Next entry"
    >
      <p className="passport-meta-label">Unfinished</p>
      <h2 className="passport-next-title">Next entry</h2>
      <p className="passport-next-sub">This passport is unfinished.</p>

      <div className="passport-next-blank">
        <PassportStamp variant="blank" className="passport-next-stamp" />
        <p className="passport-next-hint">
          Space reserved for the next destination.
        </p>
      </div>

      <footer className="passport-page-footer">
        <span />
        <span className="passport-page-number">—</span>
      </footer>
    </article>
  );
}
