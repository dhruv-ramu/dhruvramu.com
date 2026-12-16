import type { Metadata } from "next";
import Script from "next/script";
import { sans, serif, mono } from "@/lib/fonts";
import { ClientShell } from "@/components/ClientShell";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: SITE_URL }],
  creator: site.name,
  openGraph: {
    title: site.title,
    description: site.description,
    url: SITE_URL,
    siteName: site.name,
    locale: "en_US",
    type: "profile",
    firstName: "Dhruv",
    lastName: "Ramu",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`}
        </Script>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
