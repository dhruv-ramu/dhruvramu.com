import { site } from "@/lib/site";

const links = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "LinkedIn", value: "linkedin.com/in/dhruv-ramu", href: site.linkedin },
  { label: "GitHub", value: "github.com/dhruv-ramu", href: site.github },
];

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 py-14 md:py-20">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-ink">Contact</h2>
        <p className="mt-4 text-[17px] text-ink-soft">Email is the fastest way to reach me.</p>

        <dl className="mt-6 space-y-3">
          {links.map((link) => (
            <div key={link.label} className="grid grid-cols-[90px_1fr] gap-4 text-[17px]">
              <dt className="text-muted">{link.label}</dt>
              <dd>
                <a
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="text-link"
                >
                  {link.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
