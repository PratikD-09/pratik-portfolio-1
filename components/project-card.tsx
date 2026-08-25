import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const hasDetailPage = ["findmystore", "bookwhiz", "inkgenie-ai"].includes(project.slug);

  return (
    <article className="border border-border p-6 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            {project.positioning}
          </p>
          <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-fg">{project.name}</h3>
        </div>
        <div className="flex gap-3 font-mono-tight text-xs text-fg-faint">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
              GitHub ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
              Live ↗
            </a>
          )}
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fg-muted">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-border px-2 py-1 font-mono-tight text-[11px] text-fg-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.metrics.length > 0 && (
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-5 sm:grid-cols-4">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dd className="font-mono-tight text-lg font-medium text-fg">{metric.value}</dd>
              <dt className="mt-0.5 font-mono-tight text-[11px] text-fg-faint">{metric.label}</dt>
            </div>
          ))}
        </dl>
      )}

      {hasDetailPage && (
        <Link
          href={`/projects/${project.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 border-t border-border pt-5 text-sm font-medium text-fg hover:text-accent"
        >
          Read case study
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </article>
  );
}
