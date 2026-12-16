import Link from "next/link";
import { personalNav } from "@/lib/nav";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">About</h2>

        <div className="mt-6 max-w-2xl space-y-5 text-[17px] text-ink-soft leading-relaxed">
          <p>
            I study Business Economics and Molecular &amp; Cell Biology at UC San
            Diego and graduate in 2029 (GPA 3.7, Provost Honors).
          </p>
          <p>
            I started in research: cancer survival analysis at the Indian Institute
            of Science, plant pathology at the University of Agricultural Sciences,
            Bangalore, and a vision-correcting display that I presented at ISEF 2024.
            Now I work on the business side of the same science: which patients a
            drug should be tested in, what keeps physicians from adopting a new
            diagnostic, and how a young company brings its unit costs down. In summer
            2027 I join ClearView Healthcare Partners in San Francisco.
          </p>
          <p>
            Outside of work I hold a black belt in Tang Soo Do, run, hike, camp and
            play badminton, and teach computer science as a volunteer. I speak
            English, Spanish, Hindi and Gujarati.
          </p>
          <p className="text-[16px]">
            More personal:{" "}
            {personalNav.map((link, i) => (
              <span key={link.href}>
                {i > 0 && " · "}
                <Link href={link.href} className="text-link">
                  {link.label}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
