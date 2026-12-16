import type { Metadata } from "next";
import { getAllProjects } from "@/lib/content";
import { ProjectsArchive } from "@/components/ProjectsArchive";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description:
    "Projects by Dhruv Ramu in healthcare strategy, computational biology, research education and engineering.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  return <ProjectsArchive projects={projects} />;
}
