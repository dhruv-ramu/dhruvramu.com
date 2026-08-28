"use client";

import { useMemo } from "react";
import { passportCountries } from "@/data/passport";
import { cn } from "@/lib/utils";

interface PassportTimelineProps {
  activeCountryIndex: number | null;
  onSelect: (index: number) => void;
  open?: boolean;
  className?: string;
}

export function PassportTimeline({
  activeCountryIndex,
  onSelect,
  open = true,
  className,
}: PassportTimelineProps) {
  const years = useMemo(() => {
    const map = new Map<string, number>();
    passportCountries.forEach((c, i) => {
      const y = c.sortDate.slice(0, 4);
      if (!map.has(y)) map.set(y, i);
    });
    return Array.from(map.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, []);

  if (!open) return null;

  const active = activeCountryIndex ?? 0;
  const pct =
    passportCountries.length <= 1
      ? 0
      : (active / (passportCountries.length - 1)) * 100;

  return (
    <div className={cn("passport-timeline", className)} role="group" aria-label="Travel timeline">
      <div className="passport-timeline-track">
        <div className="passport-timeline-fill" style={{ width: `${pct}%` }} />
        <input
          type="range"
          className="passport-timeline-range"
          min={0}
          max={passportCountries.length - 1}
          step={1}
          value={active}
          onChange={(e) => onSelect(Number(e.target.value))}
          aria-valuemin={0}
          aria-valuemax={passportCountries.length - 1}
          aria-valuenow={active}
          aria-valuetext={
            passportCountries[active]
              ? `${passportCountries[active].name}, ${passportCountries[active].dateLabel}`
              : undefined
          }
          aria-label="Scrub through countries chronologically"
        />
      </div>
      <div className="passport-timeline-years" aria-hidden>
        {years.map(([year]) => (
          <span key={year}>{year}</span>
        ))}
      </div>
      <p className="passport-timeline-current" aria-live="polite">
        {passportCountries[active] ? (
          <>
            <strong>{passportCountries[active].name}</strong>
            <span> · {passportCountries[active].dateLabel}</span>
          </>
        ) : (
          <span>Select a country</span>
        )}
      </p>
    </div>
  );
}
