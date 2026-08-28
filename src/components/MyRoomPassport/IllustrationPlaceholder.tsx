"use client";

import { cn } from "@/lib/utils";
import type { CSSProperties } from "react";
import type { IllustrationVariant } from "@/data/passport-types";

interface IllustrationPlaceholderProps {
  countryName: string;
  motif?: IllustrationVariant;
  caption?: string;
  className?: string;
  accent?: string;
}

function MotifSvg({ motif }: { motif: IllustrationVariant }) {
  switch (motif) {
    case "architecture":
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          <path d="M20 90 V40 L40 28 V90 M40 90 V35 L70 18 V90 M70 90 V45 L100 32 V90 M100 90 V50 L140 38 V90" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M10 90 H150" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        </svg>
      );
    case "route":
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          <circle cx="28" cy="70" r="3" fill="currentColor" opacity="0.5" />
          <circle cx="130" cy="28" r="3" fill="currentColor" opacity="0.5" />
          <path d="M28 70 C50 70 55 40 80 42 C105 44 110 28 130 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M20 20 H40 M120 80 H140" stroke="currentColor" strokeWidth="0.8" opacity="0.35" />
        </svg>
      );
    case "object":
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          <ellipse cx="80" cy="58" rx="28" ry="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M80 36 V22 M68 42 L58 30 M92 42 L102 30" stroke="currentColor" strokeWidth="1" opacity="0.55" />
          <rect x="72" y="54" width="16" height="10" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case "urban":
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 8 }).map((_, c) => (
              <rect
                key={`${r}-${c}`}
                x={18 + c * 16}
                y={18 + r * 14}
                width="12"
                height="10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.7"
                opacity={0.35 + ((r + c) % 3) * 0.15}
              />
            ))
          )}
        </svg>
      );
    case "coastline":
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          <path d="M8 55 C30 40 45 70 70 52 C95 34 110 60 152 48" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M8 70 C35 58 50 85 78 68 C110 48 125 78 152 65" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <circle cx="40" cy="30" r="2" fill="currentColor" opacity="0.35" />
        </svg>
      );
    case "contour":
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          <ellipse cx="80" cy="50" rx="50" ry="32" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
          <ellipse cx="80" cy="50" rx="35" ry="22" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <ellipse cx="80" cy="50" rx="18" ry="11" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M80 20 V80 M40 50 H120" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
        </svg>
      );
    case "landscape":
    default:
      return (
        <svg viewBox="0 0 160 100" className="passport-illo-svg" aria-hidden>
          <path d="M8 78 L40 42 L62 60 L95 28 L152 78 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 78 H152" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <circle cx="128" cy="24" r="6" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        </svg>
      );
  }
}

export function IllustrationPlaceholder({
  countryName,
  motif = "landscape",
  caption = "Illustration and caption will be added in Phase 2.",
  className,
  accent,
}: IllustrationPlaceholderProps) {
  return (
    <figure
      className={cn("passport-illo", className)}
      style={
        accent
          ? ({ ["--passport-illo-accent"]: accent } as CSSProperties)
          : undefined
      }
    >
      <div
        className="passport-illo-frame"
        role="img"
        aria-label={`Engraved illustration placeholder for ${countryName}`}
      >
        <div className="passport-illo-hatch" aria-hidden />
        <MotifSvg motif={motif} />
        <p className="passport-illo-motif-label">{motif}</p>
      </div>
      <figcaption className="passport-illo-caption">{caption}</figcaption>
    </figure>
  );
}
