export interface ExperienceItem {
  org: string;
  role: string;
  location: string;
  dates: string;
  points: string[];
  href?: string;
}

/** Mirrors the resume. Update both together. */
export const experience: ExperienceItem[] = [
  {
    org: "ClearView Healthcare Partners",
    role: "Incoming Consulting Summer Analyst",
    location: "San Francisco, CA",
    dates: "Summer 2027",
    points: [],
  },
  {
    org: "Illudent Therapeutics",
    role: "Clinical Strategy Analyst",
    location: "San Diego, CA",
    dates: "Summer 2026",
    points: [
      "Evaluated genomic, preclinical and biomarker data across 41+ therapeutic markers to find efficacy signals and characterize responder populations for the lead precision-oncology drug.",
      "Supported Phase I planning through analysis of patient-selection criteria, biomarker strategy, competing oncology programs and contract research organizations.",
    ],
  },
  {
    org: "Triton Consulting Group",
    role: "Project Manager",
    location: "UC San Diego",
    dates: "2026 to present",
    points: [
      "Lead and support student consulting engagements in healthcare, technology and real estate, from market research to growth and operations recommendations.",
      "On the Consulting Committee: client outreach, scoping and statements of work. Sourced a Series D healthcare client valued at $500M+.",
    ],
  },
  {
    org: "Claisen",
    role: "Research & Strategy Intern",
    location: "Boston, MA",
    dates: "Summer 2025",
    points: [
      "Negotiated supplier contracts and redesigned fulfillment for GI-focused products, cutting unit COGS by 21%.",
      "First author on a digital health framework paper and named inventor on a USPTO patent filing on personalized treatment pathways.",
      "Led HIPAA compliance training and implementation across the full tech stack.",
    ],
  },
  {
    org: "Indian Institute of Science (IISc)",
    role: "Research Intern",
    location: "Bangalore, India",
    dates: "Summer 2024",
    points: [
      "Analyzed RNA-seq and survival data across 20,000+ genes to identify prognostic cancer biomarkers using Kaplan-Meier and Cox proportional hazards models.",
    ],
    href: "/projects/tcga-survival-analysis",
  },
  {
    org: "International Research Olympiad",
    role: "Co-Founder & Board Member",
    location: "Nonprofit 501(c)(3)",
    dates: "2023 to present",
    points: [
      "Co-founded a research olympiad for high school students and grew it to 13,000+ participants in 80+ countries with 200+ school clubs. Lead 15+ staff.",
      "Raised $82,500, built a 32-exam curriculum and textbook, and hosted finals at Harvard University in 2024, 2025 and 2026.",
    ],
    href: "/projects/international-research-olympiad",
  },
];
