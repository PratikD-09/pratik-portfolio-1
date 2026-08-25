import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectDetail({ project }: { project: Project }) {
  return (
    <article className="container-px py-16">
      <Link href="/projects" className="font-mono-tight text-xs text-fg-faint hover:text-fg">
        ← All projects
      </Link>

      <header className="mt-6 border-b border-border pb-10">
        <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
          {project.positioning}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-fg-muted">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-border px-2 py-1 font-mono-tight text-[11px] text-fg-muted"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-5 font-mono-tight text-xs text-fg-muted">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
              GitHub ↗
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
              Live demo ↗
            </a>
          )}
        </div>
      </header>

      {project.metrics.length > 0 && (
        <section className="border-b border-border py-10">
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Performance
          </p>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dd className="font-mono-tight text-2xl font-medium text-fg">{metric.value}</dd>
                <dt className="mt-1 font-mono-tight text-xs text-fg-faint">{metric.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      <div className="grid gap-10 py-10 md:grid-cols-2">
        {project.problem && (
          <section>
            <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
              Problem
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.problem}</p>
          </section>
        )}
        {project.solution && (
          <section>
            <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
              Solution
            </p>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.solution}</p>
          </section>
        )}
      </div>

      {project.architecture && (
        <section className="border-t border-border py-10">
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Architecture
          </p>
          <div className="mt-4 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {project.architecture.map((layer) => (
              <div key={layer.layer} className="bg-bg p-4">
                <p className="font-mono-tight text-[11px] uppercase tracking-widest text-fg-faint">
                  {layer.layer}
                </p>
                <p className="mt-1.5 text-sm text-fg">{layer.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {project.decisions && (
        <section className="border-t border-border py-10">
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Key Engineering Decisions
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {project.decisions.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.security && (
        <section className="border-t border-border py-10">
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Security
          </p>
          <ul className="mt-4 flex flex-col gap-3">
            {project.security.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                <span className="mt-2 h-1 w-1 shrink-0 bg-fg-faint" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.result && (
        <section className="border-t border-border py-10">
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Result
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-fg-muted">{project.result}</p>
        </section>
      )}
    </article>
  );
}
