import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  external?: boolean;
  download?: string | boolean;
}

export function Button({
  href,
  children,
  variant = "secondary",
  className,
  onClick,
  type = "button",
  external,
  download,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-1.5 text-[15px] font-medium px-5 py-2.5 rounded-md border transition-colors duration-150";

  const variants = {
    primary: "bg-accent text-background border-accent hover:bg-accent-ink hover:border-accent-ink",
    secondary: "bg-transparent text-ink border-line-dark hover:border-ink",
    ghost: "bg-transparent text-muted border-transparent hover:text-ink px-0",
  };

  const classes = cn(base, variants[variant], className);

  if (href) {
    if (href.startsWith("mailto:")) {
      return (
        <a href={href} className={classes}>
          {children}
        </a>
      );
    }
    if (external || download) {
      return (
        <a
          href={href}
          className={classes}
          target={download ? undefined : "_blank"}
          rel={download ? undefined : "noopener noreferrer"}
          download={download || undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
