"use client";

import { ThemeProvider } from "@/components/ThemeProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { HashScroll } from "@/components/HashScroll";

export function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <HashScroll />
      <SiteHeader />
      <div className="flex flex-col min-h-screen">
        <main className="flex-1 overflow-x-hidden">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
