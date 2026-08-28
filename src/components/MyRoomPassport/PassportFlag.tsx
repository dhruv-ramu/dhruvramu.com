"use client";

import { cn } from "@/lib/utils";

/** Convert ISO 3166-1 alpha-2 to regional-indicator flag emoji (no external assets). */
export function isoToFlagEmoji(isoCode: string): string {
  const code = isoCode.trim().toUpperCase();
  if (code.length !== 2) return "";
  const A = 0x1f1e6;
  const base = "A".charCodeAt(0);
  return String.fromCodePoint(
    A + (code.charCodeAt(0) - base),
    A + (code.charCodeAt(1) - base)
  );
}

interface PassportFlagProps {
  isoCode: string;
  alt: string;
  className?: string;
  size?: "sm" | "md";
}

export function PassportFlag({
  isoCode,
  alt,
  className,
  size = "sm",
}: PassportFlagProps) {
  const emoji = isoToFlagEmoji(isoCode);

  return (
    <span
      className={cn(
        "passport-flag inline-flex items-center justify-center leading-none select-none",
        size === "sm" && "text-base",
        size === "md" && "text-xl",
        className
      )}
      role="img"
      aria-label={alt}
      title={alt}
    >
      {emoji}
    </span>
  );
}
