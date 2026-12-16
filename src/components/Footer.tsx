import Link from "next/link";
import { personalNav } from "@/lib/nav";
import { RESUME_PDF } from "@/lib/resume";
import { site } from "@/lib/site";

const linkClass = "text-muted hover:text-ink transition-colors";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-10 text-[15px]">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <p className="font-semibold text-ink">{site.name}</p>
            <p className="mt-1 text-muted">San Diego, California</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={`mailto:${site.email}`} className={linkClass}>Email</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
            <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className={linkClass}>Resume</a>
            <Link href="/projects" className={linkClass}>All projects</Link>
            {personalNav.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="mt-8 text-sm text-muted-light">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
