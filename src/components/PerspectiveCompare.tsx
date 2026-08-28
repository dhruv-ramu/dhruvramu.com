import { cn } from "@/lib/utils";

interface PerspectiveCompareProps {
  outsideLabel?: string;
  outsideTitle: string;
  outsideBody: string;
  insideLabel?: string;
  insideTitle: string;
  insideBody: string;
  className?: string;
}

export function PerspectiveCompare({
  outsideLabel = "From outside",
  outsideTitle,
  outsideBody,
  insideLabel = "From inside",
  insideTitle,
  insideBody,
  className,
}: PerspectiveCompareProps) {
  return (
    <div
      className={cn(
        "my-10 grid md:grid-cols-2 gap-0 border border-line rounded-2xl overflow-hidden shadow-[4px_4px_0_var(--line-dark)]",
        className
      )}
    >
      <div className="p-6 md:p-8 bg-paper-deep border-b md:border-b-0 md:border-r border-line">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-4">
          {outsideLabel}
        </p>
        <h4 className="font-display text-xl md:text-2xl font-medium tracking-tight text-ink mb-3">
          {outsideTitle}
        </h4>
        <p className="font-body text-ink-soft leading-[1.75]">{outsideBody}</p>
      </div>
      <div className="p-6 md:p-8 bg-paper relative">
        <div
          className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent/20 via-gold/30 to-accent/20"
          aria-hidden
        />
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent mb-4">
          {insideLabel}
        </p>
        <h4 className="font-display text-xl md:text-2xl font-medium tracking-tight text-ink mb-3">
          {insideTitle}
        </h4>
        <p className="font-body text-ink-soft leading-[1.75]">{insideBody}</p>
      </div>
    </div>
  );
}
