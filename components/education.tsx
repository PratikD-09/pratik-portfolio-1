import SectionHeading from "@/components/section-heading";
import { certifications, education } from "@/data/education";

export default function Education() {
  return (
    <section id="education" className="container-px scroll-mt-20 border-b border-border py-16">
      <SectionHeading eyebrow="06 — Education" title="Education & Certifications" />

      <div className="grid gap-10 md:grid-cols-2">
        <div className="border border-border p-6">
          <p className="font-medium text-fg">{education.institution}</p>
          <p className="mt-1 text-sm text-fg-muted">{education.degree}</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono-tight text-xs text-fg-faint">
            <span>{education.period}</span>
            <span>{education.location}</span>
            <span>CGPA {education.cgpa}</span>
          </div>
        </div>

        <div>
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Certifications
          </p>
          <ul className="mt-3 flex flex-col gap-3">
            {certifications.map((cert) => (
              <li key={cert.name} className="border-t border-border pt-3 first:border-t-0 first:pt-0">
                <p className="text-sm text-fg">{cert.name}</p>
                <p className="mt-0.5 text-xs text-fg-faint">{cert.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
