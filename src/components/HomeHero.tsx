import Image from "next/image";
import { Button } from "./Button";
import { RESUME_PDF } from "@/lib/resume";
import { site } from "@/lib/site";

const highlights = [
  { value: "13,000+", label: "students in 80+ countries in the research olympiad I co-founded" },
  { value: "25", label: "physician interviews behind a 100K-test market sizing for a cancer diagnostic" },
  { value: "21%", label: "lower unit COGS from a supplier and fulfillment redesign at Claisen" },
  { value: "41+", label: "therapeutic markers analyzed for a precision-oncology drug at Illudent" },
];

export function HomeHero() {
  return (
    <section id="home" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-10 md:gap-14 items-start">
          <div>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-ink">
              Dhruv Ramu
            </h1>
            <p className="mt-5 text-xl md:text-[1.6rem] leading-snug text-ink max-w-2xl">
              I work on strategy for biotech and diagnostics, with a background in
              cancer genomics research.
            </p>
            <p className="mt-5 text-[17px] text-ink-soft max-w-2xl leading-relaxed">
              Business Economics and Molecular &amp; Cell Biology at UC San Diego,
              Class of 2029. Incoming Summer Analyst at{" "}
              <span className="text-ink font-medium">ClearView Healthcare Partners</span>.
              Co-founder of the{" "}
              <a href={site.iro} target="_blank" rel="noopener noreferrer" className="text-link">
                International Research Olympiad
              </a>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={RESUME_PDF} external variant="primary">
                Resume (PDF)
              </Button>
              <Button href={site.linkedin} external>
                LinkedIn
              </Button>
              <Button href={`mailto:${site.email}`}>
                Email
              </Button>
            </div>
          </div>

          <div className="order-first md:order-none w-36 md:w-full">
            <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-paper-deep">
              <Image
                src={site.headshot}
                alt={site.headshotAlt}
                fill
                priority
                className="object-cover object-top"
                sizes="(max-width: 768px) 144px, 220px"
              />
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 border-t border-line pt-8">
          {highlights.map((h) => (
            <div key={h.value}>
              <dt className="text-2xl font-semibold text-ink tabular-nums">{h.value}</dt>
              <dd className="mt-1 text-[15px] text-muted leading-snug">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
