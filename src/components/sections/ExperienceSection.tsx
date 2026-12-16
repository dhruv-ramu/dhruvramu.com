import Link from "next/link";
import { experience } from "@/lib/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">Experience</h2>

        <ol className="mt-8">
          {experience.map((item) => (
            <li
              key={`${item.org}-${item.dates}`}
              className="grid grid-cols-1 md:grid-cols-[170px_1fr] gap-1 md:gap-8 py-6 border-t border-line first:border-t-0 first:pt-0"
            >
              <p className="text-[15px] text-muted tabular-nums md:pt-0.5">{item.dates}</p>
              <div>
                <h3 className="text-lg font-semibold text-ink leading-snug">
                  {item.role}
                  <span className="font-normal text-ink-soft">, {item.org}</span>
                </h3>
                <p className="text-[15px] text-muted">{item.location}</p>
                {item.points.length > 0 && (
                  <ul className="mt-3 space-y-2 text-[16px] text-ink-soft leading-relaxed list-disc pl-5 marker:text-line-dark">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
                {item.href && (
                  <Link href={item.href} className="mt-3 inline-block text-[15px] text-link">
                    Read more
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
