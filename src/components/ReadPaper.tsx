"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import "./ReadPaper.css";

type PlotKind = "km" | "ros";

interface ReadPaperProps {
  href: string;
  title: string;
  runningHead?: string;
  year?: string;
  stamp?: string;
  plot?: PlotKind;
  kicker?: string;
  cta?: string;
  className?: string;
}

const kmRestLow = "M32 18 H52 V24 H80 V30 H118 V36 H156 V42 H188";
const kmHoverLow = "M32 18 H52 V22 H80 V26 H118 V30 H156 V34 H188";
const kmRestHigh = "M32 18 H44 V36 H62 V54 H84 V70 H110 V84 H142 V94 H166 V100 H188";
const kmHoverHigh = "M32 18 H44 V40 H62 V62 H84 V80 H110 V94 H142 V104 H166 V110 H188";

function PlotFrame({
  yLabel,
  xLabel,
  yTicks,
}: {
  yLabel: string;
  xLabel: string;
  yTicks: [string, number][];
}) {
  return (
    <>
      <text
        x="12"
        y="72"
        className="read-paper-axis-label"
        transform="rotate(-90 12 72)"
      >
        {yLabel}
      </text>
      <text x="110" y="128" textAnchor="middle" className="read-paper-axis-label">
        {xLabel}
      </text>
      <line x1="32" y1="18" x2="32" y2="118" className="read-paper-axis" />
      <line x1="32" y1="118" x2="188" y2="118" className="read-paper-axis" />
      <line x1="32" y1="68" x2="188" y2="68" className="read-paper-grid" />
      <line x1="32" y1="18" x2="188" y2="18" className="read-paper-grid" />
      {yTicks.map(([label, y]) => (
        <text key={label} x="26" y={y} textAnchor="end" className="read-paper-tick">
          {label}
        </text>
      ))}
    </>
  );
}

function KmPlot({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 200 132" className="read-paper-svg">
      <PlotFrame
        yLabel="Survival"
        xLabel="Time"
        yTicks={[
          ["1", 21],
          ["0.5", 71],
          ["0", 118],
        ]}
      />
      <motion.path
        className="read-paper-curve read-paper-curve-low"
        initial={false}
        animate={{ d: active ? kmHoverLow : kmRestLow }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        className="read-paper-curve read-paper-curve-high"
        initial={false}
        animate={{ d: active ? kmHoverHigh : kmRestHigh }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      />
      <g className="read-paper-censors">
        <path d="M64 24 v-4 M96 30 v-4 M138 36 v-4" />
        <path
          d="M52 36 v-4 M74 54 v-4 M98 70 v-4 M126 84 v-4"
          className="read-paper-censors-high"
        />
      </g>
      <motion.text
        x="186"
        y="14"
        textAnchor="end"
        className="read-paper-pvalue"
        initial={false}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        p = 0.004
      </motion.text>
      <g className="read-paper-legend">
        <line x1="40" y1="100" x2="52" y2="100" className="read-paper-curve-low" />
        <text x="56" y="103">
          Low expr.
        </text>
        <line x1="40" y1="110" x2="52" y2="110" className="read-paper-curve-high" />
        <text x="56" y="113">
          High expr.
        </text>
      </g>
    </svg>
  );
}

function RosPlot({ active }: { active: boolean }) {
  const bars = [
    {
      x: 46,
      label: "Gradual",
      className: "read-paper-bar read-paper-bar-gradual",
      rest: 64,
      hover: 70,
    },
    {
      x: 90,
      label: "Ctrl",
      className: "read-paper-bar read-paper-bar-control",
      rest: 46,
      hover: 46,
    },
    {
      x: 134,
      label: "Rapid",
      className: "read-paper-bar read-paper-bar-rapid",
      rest: 28,
      hover: 22,
    },
  ] as const;

  return (
    <svg viewBox="0 0 200 132" className="read-paper-svg">
      <PlotFrame
        yLabel="Damage"
        xLabel=""
        yTicks={[
          ["1", 24],
          ["0", 118],
        ]}
      />
      {bars.map((bar) => {
        const y = active ? bar.hover : bar.rest;
        return (
          <g key={bar.label}>
            <rect
              x={bar.x}
              y={y}
              width="28"
              height={118 - y}
              rx="1.2"
              className={bar.className}
            />
            <text
              x={bar.x + 14}
              y="128"
              textAnchor="middle"
              className="read-paper-tick"
            >
              {bar.label}
            </text>
          </g>
        );
      })}
      <motion.g
        className="read-paper-bracket"
        initial={false}
        animate={{ opacity: active ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <path d="M60 18 H146 M60 18 v4 M146 18 v4" />
        <text x="103" y="14" textAnchor="middle" className="read-paper-pvalue">
          p = 0.0005
        </text>
      </motion.g>
    </svg>
  );
}

export function ReadPaper({
  href,
  title,
  runningHead = "Ramu et al.",
  year = "2025",
  stamp = "PDF",
  plot = "km",
  kicker,
  cta,
  className,
}: ReadPaperProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const active = hovered && !prefersReducedMotion;
  const isPreprint = /rxiv/i.test(stamp);
  const resolvedKicker = kicker ?? (isPreprint ? "Fig. 0 · Preprint" : "Fig. 0 · Offprint");
  const resolvedCta = cta ?? (isPreprint ? "Open the preprint" : "Open the manuscript");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "read-paper",
        stamp.length > 4 && "read-paper-wide-stamp",
        className
      )}
      aria-label={`${resolvedCta}: ${title}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <span className="read-paper-ear" aria-hidden />

      <div className="read-paper-plot" aria-hidden>
        {plot === "ros" ? <RosPlot active={active} /> : <KmPlot active={active} />}
      </div>

      <div className="read-paper-meta">
        <p className="read-paper-kicker">{resolvedKicker}</p>
        <p className="read-paper-title">{title}</p>
        <p className="read-paper-running">
          {runningHead}
          {year ? ` · ${year}` : ""}
        </p>
        <span className="read-paper-cta">
          {resolvedCta}
          <span className="read-paper-arrow" aria-hidden>
            →
          </span>
        </span>
        <span
          className={cn(
            "read-paper-stamp",
            stamp.length > 4 && "read-paper-stamp-wide"
          )}
          aria-hidden
        >
          <em>{stamp}</em>
        </span>
      </div>
    </a>
  );
}
