"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import { siteNav } from "@/lib/nav";

type NavItem = (typeof siteNav)[number];

function isActive(pathname: string, item: NavItem) {
  if ("hash" in item || "external" in item) return false;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

function NavLink({
  item,
  onClick,
  className,
}: {
  item: NavItem;
  onClick?: () => void;
  className?: string;
}) {
  const pathname = usePathname();
  const active = isActive(pathname, item);
  const classes = cn(
    "text-[15px] transition-colors duration-150",
    active ? "text-ink font-medium" : "text-muted hover:text-ink",
    className
  );

  if ("external" in item) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={classes}>
        {item.label}
      </a>
    );
  }

  return (
    <Link href={item.href} onClick={onClick} className={classes}>
      {item.label}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/95 backdrop-blur">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-4">
        <div className="flex items-center justify-between gap-6">
          <Link
            href="/"
            className="text-[17px] font-semibold tracking-tight text-ink hover:text-accent transition-colors shrink-0"
          >
            Dhruv Ramu
          </Link>

          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {siteNav.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              className="md:hidden text-sm text-ink border border-line rounded px-3 py-1.5"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label="Toggle menu"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-background">
          <nav className="px-6 py-4 flex flex-col gap-4" aria-label="Mobile navigation">
            {siteNav.map((item) => (
              <NavLink key={item.href} item={item} onClick={() => setOpen(false)} />
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
