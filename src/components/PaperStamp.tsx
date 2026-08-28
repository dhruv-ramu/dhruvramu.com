import { cn } from "@/lib/utils";

interface PaperStampProps {
  /** Brand name shown as the stamp's main line, e.g. "bioRxiv". */
  label: string;
  /** Tiny line above the label, e.g. "Preprint". */
  eyebrow?: string;
  /** Tiny line below the label, e.g. a DOI. */
  sublabel?: string;
  url: string;
  className?: string;
}

/**
 * A rubber-stamp style link to a paper's canonical home (preprint server,
 * journal, DOI). Sits over the project hero figure and straightens on hover.
 */
export function PaperStamp({
  label,
  eyebrow,
  sublabel,
  url,
  className,
}: PaperStampProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Read the ${eyebrow ?? "paper"} on ${label}`}
      className={cn(
        "group block -rotate-[7deg] transition-transform duration-500 ease-out",
        "hover:rotate-0 hover:scale-[1.04] focus-visible:rotate-0 focus-visible:outline-none",
        className
      )}
    >
      <span
        className={cn(
          "relative flex flex-col items-center gap-[3px] rounded-[3px]",
          "border-2 border-accent/55 bg-paper/85 px-4 py-2.5 backdrop-blur-[3px]",
          "shadow-[0_2px_14px_rgba(0,0,0,0.12)] transition-colors duration-300",
          "group-hover:border-accent group-hover:bg-paper/95"
        )}
      >
        {/* inner hairline rule — the giveaway detail on a real stamp */}
        <span
          className="pointer-events-none absolute inset-[3px] rounded-[1px] border border-accent/30 transition-colors duration-300 group-hover:border-accent/50"
          aria-hidden
        />

        {eyebrow && (
          <span className="relative font-mono text-[7px] uppercase leading-none tracking-[0.3em] text-accent/70 transition-colors duration-300 group-hover:text-accent">
            {eyebrow}
          </span>
        )}

        <span className="relative font-mono text-[13px] leading-none tracking-[0.02em] text-accent transition-colors duration-300 group-hover:text-accent-ink">
          {label}
        </span>

        {sublabel && (
          <span className="relative font-mono text-[7px] uppercase leading-none tracking-[0.16em] text-accent/60 transition-colors duration-300 group-hover:text-accent/85">
            {sublabel}
          </span>
        )}
      </span>
    </a>
  );
}
