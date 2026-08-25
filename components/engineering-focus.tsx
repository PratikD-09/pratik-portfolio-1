import SectionHeading from "@/components/section-heading";
import { engineeringFocus } from "@/data/skills";

export default function EngineeringFocus() {
  return (
    <section className="container-px border-b border-border py-16">
      <SectionHeading eyebrow="05 — Capabilities" title="Engineering Focus" />
      <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {engineeringFocus.map((item) => (
          <div key={item.title} className="bg-bg p-5">
            <span className="font-mono-tight text-[11px] text-accent">[{item.tag}]</span>
            <h3 className="mt-2 text-sm font-medium text-fg">{item.title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
