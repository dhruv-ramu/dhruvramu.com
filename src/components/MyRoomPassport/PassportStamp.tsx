"use client";

import { cn } from "@/lib/utils";

interface PassportStampProps {
  code?: string;
  label?: string;
  className?: string;
  variant?: "ink" | "outline" | "blank";
}

export function PassportStamp({
  code = "DR",
  label = "ENTRY",
  className,
  variant = "ink",
}: PassportStampProps) {
  return (
    <div
      className={cn(
        "passport-stamp",
        variant === "ink" && "passport-stamp--ink",
        variant === "outline" && "passport-stamp--outline",
        variant === "blank" && "passport-stamp--blank",
        className
      )}
      aria-hidden={variant === "blank"}
    >
      <span className="passport-stamp-ring" />
      {variant !== "blank" && (
        <>
          <span className="passport-stamp-code">{code}</span>
          <span className="passport-stamp-label">{label}</span>
        </>
      )}
    </div>
  );
}
