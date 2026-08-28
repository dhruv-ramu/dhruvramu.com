"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { passportCountries } from "@/data/passport";
import { cn } from "@/lib/utils";

interface PassportIndexPanelProps {
  open: boolean;
  onClose: () => void;
  onSelect: (index: number) => void;
  activeCountryIndex: number | null;
  reducedMotion?: boolean;
}

export function PassportIndexPanel({
  open,
  onClose,
  onSelect,
  activeCountryIndex,
  reducedMotion,
}: PassportIndexPanelProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return passportCountries.map((c, i) => ({ c, i }));
    return passportCountries
      .map((c, i) => ({ c, i }))
      .filter(({ c }) => c.name.toLowerCase().includes(q));
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="passport-index-panel-root"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            className="passport-index-panel-backdrop"
            aria-label="Close index"
            onClick={onClose}
          />
          <motion.aside
            className="passport-index-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={reducedMotion ? false : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={reducedMotion ? undefined : { x: 24, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="passport-index-panel-header">
              <div>
                <p className="passport-meta-label">Contents</p>
                <h2 id={titleId} className="passport-index-panel-title">
                  Country index
                </h2>
              </div>
              <button
                type="button"
                className="passport-ctrl"
                onClick={onClose}
                aria-label="Close index panel"
              >
                <X size={16} aria-hidden />
              </button>
            </header>

            <label className="passport-index-search">
              <span className="sr-only">Filter countries</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Find a country…"
                autoComplete="off"
              />
            </label>

            <ul className="passport-index-panel-list">
              {filtered.map(({ c, i }) => (
                <li key={c.id}>
                  <button
                    type="button"
                    className={cn(
                      "passport-index-panel-row",
                      activeCountryIndex === i &&
                        "passport-index-panel-row--active"
                    )}
                    onClick={() => onSelect(i)}
                    aria-current={
                      activeCountryIndex === i ? "page" : undefined
                    }
                  >
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span>{c.name}</span>
                    <span>{c.dateLabel}</span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="passport-index-empty">No matches</li>
              )}
            </ul>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
