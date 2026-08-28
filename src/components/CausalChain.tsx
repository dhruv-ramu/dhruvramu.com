import { cn } from "@/lib/utils";

interface CausalChainProps {
  step1: string;
  step2: string;
  step3: string;
  step4: string;
  step5?: string;
  className?: string;
}

export function CausalChain({
  step1,
  step2,
  step3,
  step4,
  step5,
  className,
}: CausalChainProps) {
  const steps = [step1, step2, step3, step4, step5].filter(
    (step): step is string => Boolean(step)
  );

  return (
    <div className={cn("my-10", className)}>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted mb-5">
        The chain
      </p>
      <div className="relative pl-6 border-l-2 border-line-dark space-y-0">
        {steps.map((step, i) => (
          <div key={i} className="relative pb-6 last:pb-0">
            <span
              className="absolute -left-[calc(0.75rem+1px)] top-1.5 w-2.5 h-2.5 rounded-full bg-paper border-2 border-accent"
              aria-hidden
            />
            <p className="font-body text-ink-soft leading-[1.75] pl-4">{step}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
