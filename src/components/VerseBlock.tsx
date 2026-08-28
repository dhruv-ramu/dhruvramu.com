import { cn } from "@/lib/utils";

interface VerseBlockProps {
  line1: string;
  line2?: string;
  line3?: string;
  line4?: string;
  className?: string;
}

export function VerseBlock({
  line1,
  line2,
  line3,
  line4,
  className,
}: VerseBlockProps) {
  const lines = [line1, line2, line3, line4].filter(
    (line): line is string => Boolean(line)
  );

  return (
    <div
      className={cn(
        "my-10 py-10 px-6 md:px-12 border-y border-line bg-paper-deep/60",
        className
      )}
    >
      <div className="max-w-xl mx-auto space-y-3 text-center">
        {lines.map((line, i) => (
          <p
            key={i}
            className="font-display text-xl md:text-2xl italic font-medium tracking-tight text-ink leading-snug"
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
