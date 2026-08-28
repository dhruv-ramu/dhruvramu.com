import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StatIcon = "students" | "globe" | "clubs" | "staff";

interface StatProps {
  value: string;
  label: string;
  icon?: StatIcon;
  className?: string;
}

function StudentsGraphic() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="w-10 h-10">
      <circle cx="24" cy="13" r="5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M14 32.5c1.2-6 4.4-9 10-9s8.8 3 10 9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="11" cy="17" r="3.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M5.5 32c.8-4.4 2.8-6.6 6.6-6.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="37" cy="17" r="3.5" stroke="currentColor" strokeWidth="1.3" />
      <path
        d="M42.5 32c-.8-4.4-2.8-6.6-6.6-6.6"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="24" cy="38.5" r="1.2" fill="var(--gold)" />
    </svg>
  );
}

function GlobeGraphic() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="w-10 h-10">
      <circle cx="24" cy="24" r="12.5" stroke="currentColor" strokeWidth="1.4" />
      <ellipse
        cx="24"
        cy="24"
        rx="5.5"
        ry="12.5"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M12 19.5h24M12 28.5h24"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M24 11.5v25"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.55"
      />
      <circle cx="33.5" cy="16.5" r="1.6" fill="var(--gold)" />
    </svg>
  );
}

function ClubsGraphic() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="w-10 h-10">
      <path
        d="M10 34V20.5L18 15l8 5.5V34"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect
        x="15.5"
        y="26"
        width="5"
        height="8"
        rx="0.6"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M26 24.5h12V34H10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M29.5 24.5V20l4.5-3 4.5 3v4.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M18 15V11.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="18" cy="10" r="1.4" fill="var(--gold)" />
    </svg>
  );
}

function StaffGraphic() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden className="w-10 h-10">
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="32" cy="16" r="4" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="24" cy="30" r="4" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M19.2 18.8 22.2 27.2M28.8 18.8 25.8 27.2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="8.5" r="1.3" fill="var(--gold)" />
      <path
        d="M24 10.2v3.2"
        stroke="var(--gold)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

const graphics: Record<StatIcon, () => ReactNode> = {
  students: StudentsGraphic,
  globe: GlobeGraphic,
  clubs: ClubsGraphic,
  staff: StaffGraphic,
};

export function Stat({ value, label, icon, className }: StatProps) {
  const Graphic = icon ? graphics[icon] : undefined;

  return (
    <div
      className={cn(
        "bg-paper px-4 py-5 md:px-5 md:py-6 flex flex-col items-start gap-3",
        className
      )}
    >
      <span className="text-ink-soft">{Graphic ? <Graphic /> : null}</span>
      <p className="font-display text-3xl md:text-[2.15rem] font-medium tracking-tight text-ink leading-none">
        {value}
      </p>
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted leading-snug">
        {label}
      </p>
    </div>
  );
}

interface StatGridProps {
  label?: string;
  children: ReactNode;
  className?: string;
}

export function StatGrid({
  label = "At a glance",
  children,
  className,
}: StatGridProps) {
  return (
    <div className={cn("my-10 not-prose", className)}>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-4">
        {label}
      </p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-line border border-line rounded-2xl overflow-hidden shadow-[3px_3px_0_var(--line-dark)]">
        {children}
      </div>
    </div>
  );
}
