import type { Metadata } from "next";
import { HomeHero } from "@/components/HomeHero";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WritingSection } from "@/components/sections/WritingSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { getAllProjects, getAllWriting } from "@/lib/content";
import { SITE_URL, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** Structured data so search engines know who this site is about. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: site.name,
      url: SITE_URL,
      image: `${SITE_URL}${site.headshot}`,
      email: `mailto:${site.email}`,
      description: site.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: "San Diego",
        addressRegion: "CA",
        addressCountry: "US",
      },
      affiliation: [
        {
          "@type": "CollegeOrUniversity",
          name: "University of California, San Diego",
          sameAs: "https://ucsd.edu",
        },
        {
          "@type": "Organization",
          name: "International Research Olympiad",
          url: site.iro,
        },
        {
          "@type": "Organization",
          name: "Triton Consulting Group",
        },
      ],
      knowsAbout: [
        "Healthcare strategy",
        "Biotech strategy",
        "Diagnostics commercialization",
        "Precision oncology",
        "Cancer genomics",
        "Survival analysis",
        "Market sizing",
      ],
      knowsLanguage: ["English", "Spanish", "Hindi", "Gujarati"],
      sameAs: [site.linkedin, site.github],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: site.name,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function HomePage() {
  const projects = getAllProjects();
  const writing = getAllWriting();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeHero />
      <ExperienceSection />
      <ProjectsSection projects={projects} />
      <WritingSection posts={writing} />
      <AboutSection />
      <ContactSection />
    </>
  );
}
