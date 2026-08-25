import Link from "next/link";
import SectionHeading from "@/components/section-heading";
import ProjectCard from "@/components/project-card";
import { featuredProjects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section id="projects" className="container-px scroll-mt-20 border-b border-border py-16">
      <SectionHeading eyebrow="03 — Projects" title="Engineering Projects" />
      <div className="flex flex-col gap-5">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <Link
        href="/projects"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg hover:text-accent"
      >
        View all projects
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
