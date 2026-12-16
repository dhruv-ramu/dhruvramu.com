import Link from "next/link";
import type { Project } from "@/lib/types";

const HOME_COUNT = 4;

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const visible = projects.slice(0, HOME_COUNT);

  return (
    <section id="work" className="scroll-mt-20 border-b border-line bg-paper-deep">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">Selected work</h2>
          <Link href="/projects" className="text-[15px] text-link shrink-0">
            All projects
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map((project) => {
            const fm = project.frontmatter;
            return (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group flex flex-col rounded-md border border-line bg-background p-6 hover:border-line-dark transition-colors"
              >
                <p className="text-sm text-muted">{fm.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink leading-snug group-hover:text-accent transition-colors">
                  {fm.shortTitle ?? fm.title}
                </h3>
                <p className="mt-2 text-[16px] text-ink-soft leading-relaxed">{fm.short ?? fm.summary}</p>
                {fm.highlight && (
                  <p className="mt-4 text-sm text-muted">{fm.highlight}</p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
