import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  className?: string;
}

export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block text-[13px] text-muted bg-paper-deep rounded px-2 py-0.5",
        className
      )}
    >
      {children}
    </span>
  );
}
