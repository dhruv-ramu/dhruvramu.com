"use client";

import { cn } from "@/lib/utils";

interface PhotoPlaceholderProps {
  countryName: string;
  caption?: string;
  alt?: string;
  className?: string;
  showSecondarySlot?: boolean;
}

export function PhotoPlaceholder({
  countryName,
  caption = "Personal photograph and caption will be added in Phase 2.",
  alt,
  className,
  showSecondarySlot = false,
}: PhotoPlaceholderProps) {
  return (
    <figure className={cn("passport-photo", className)}>
      <div
        className="passport-photo-frame"
        role="img"
        aria-label={
          alt ?? `Personal photograph placeholder for ${countryName}`
        }
      >
        <div className="passport-photo-guides" aria-hidden>
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="passport-photo-center">
          <svg
            width="40"
            height="28"
            viewBox="0 0 40 28"
            fill="none"
            aria-hidden
          >
            <rect
              x="1"
              y="1"
              width="38"
              height="26"
              rx="1"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.35"
            />
            <path
              d="M4 20 L14 10 L22 16 L28 9 L36 18"
              stroke="currentColor"
              strokeWidth="1"
              opacity="0.4"
              fill="none"
            />
            <circle cx="11" cy="8" r="2" fill="currentColor" opacity="0.3" />
          </svg>
          <p className="passport-photo-label">Personal photograph placeholder</p>
        </div>
      </div>
      <figcaption className="passport-photo-caption">{caption}</figcaption>
      {showSecondarySlot && (
        <div className="passport-photo-secondary" aria-hidden>
          <span>Secondary frame</span>
        </div>
      )}
    </figure>
  );
}
