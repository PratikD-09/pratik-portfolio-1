import SectionHeading from "@/components/section-heading";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="container-px scroll-mt-20 border-b border-border py-16">
      <SectionHeading eyebrow="04 — Skills" title="Skills" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.label}>
            <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
              {group.label}
            </p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-fg-muted">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
