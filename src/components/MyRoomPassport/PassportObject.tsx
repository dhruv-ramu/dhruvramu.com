"use client";

import { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PASSPORT_COUNTRY_COUNT } from "@/data/passport";

interface PassportObjectProps {
  onOpen: () => void;
  className?: string;
}

export const PassportObject = forwardRef<HTMLButtonElement, PassportObjectProps>(
  function PassportObject({ onOpen, className }, ref) {
    const prefersReducedMotion = useReducedMotion();

    return (
      <div className={cn("passport-object-wrap", className)}>
        <motion.button
          ref={ref}
          type="button"
          className="passport-object"
          onClick={onOpen}
          aria-label={`Open travel passport — ${PASSPORT_COUNTRY_COUNT} countries`}
          whileHover={
            prefersReducedMotion
              ? undefined
              : { y: -4, transition: { duration: 0.25 } }
          }
          whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        >
          <span className="passport-object-cover">
            <span className="passport-object-border" aria-hidden />
            <span className="passport-object-wear passport-object-wear--tl" aria-hidden />
            <span className="passport-object-wear passport-object-wear--br" aria-hidden />
            <span className="passport-object-monogram">D.R.</span>
            <span className="passport-object-title">Passport</span>
            <span className="passport-object-count">
              {PASSPORT_COUNTRY_COUNT} countries
            </span>
            <span className="passport-object-motif" aria-hidden>
              <svg viewBox="0 0 80 40" width="80" height="40">
                <ellipse
                  cx="40"
                  cy="20"
                  rx="34"
                  ry="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.8"
                  opacity="0.35"
                />
                <path
                  d="M10 20 H70 M40 6 V34"
                  stroke="currentColor"
                  strokeWidth="0.6"
                  opacity="0.25"
                />
              </svg>
            </span>
            <span className="passport-object-sheen" aria-hidden />
          </span>
        </motion.button>
        <p className="passport-object-caption">
          Thirty-six countries, in reverse chronological order.
        </p>
      </div>
    );
  }
);
