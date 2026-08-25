import SectionHeading from "@/components/section-heading";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="container-px scroll-mt-20 border-b border-border py-16">
      <SectionHeading eyebrow="02 — Experience" title="Experience" />
      <div className="flex flex-col">
        {experience.map((role) => (
          <article
            key={role.company}
            className="grid grid-cols-1 gap-4 border-t border-border py-8 first:border-t-0 md:grid-cols-[220px_1fr]"
          >
            <div>
              <p className="font-medium text-fg">{role.company}</p>
              <p className="mt-1 text-sm text-fg-muted">{role.role}</p>
              <p className="mt-3 font-mono-tight text-xs text-fg-faint">{role.period}</p>
              <p className="font-mono-tight text-xs text-fg-faint">{role.location}</p>
              {role.current && (
                <p className="mt-3 inline-flex items-center gap-1.5 font-mono-tight text-[11px] uppercase tracking-wide text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Current
                </p>
              )}
            </div>

            <div>
              <ul className="flex flex-col gap-2.5">
                {role.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-fg-faint" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {role.focus.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border px-2 py-1 font-mono-tight text-[11px] text-fg-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
