import type { Metadata } from "next";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack engineering projects by Pratik Dhandare, covering API architecture, database design, performance and AI application integration.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="container-px py-16">
      <SectionHeading eyebrow="Projects" title="Engineering Projects" />
      <p className="max-w-2xl text-sm leading-relaxed text-fg-muted">
        Selected work across full-stack applications, backend APIs and an AI-integrated
        product — spanning React, Next.js, Node.js, PostgreSQL, MongoDB and LangGraph.
      </p>
      <div className="mt-10 flex flex-col gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
