import SectionHeading from "@/components/section-heading";

const DOMAINS = [
  "frontend systems",
  "REST APIs",
  "databases",
  "authentication & authorization",
  "performance optimization",
  "AI application integration",
];

export default function About() {
  return (
    <section id="about" className="container-px scroll-mt-20 border-b border-border py-16">
      <SectionHeading eyebrow="01 — About" title="About" />
      <div className="grid gap-8 md:grid-cols-[1fr_1fr]">
        <p className="max-w-prose text-base leading-relaxed text-fg-muted sm:text-lg">
          I&apos;m a software developer working across the full stack — from React and
          Next.js interfaces to Node.js, Express and FastAPI services backed by
          PostgreSQL and MongoDB. My work centers on API architecture, database design
          and performance, with recent experience integrating AI workflows into
          production applications.
        </p>
        <div>
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            Where I work
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-y-2 sm:grid-cols-2">
            {DOMAINS.map((domain) => (
              <li key={domain} className="flex items-start gap-2 text-sm text-fg">
                <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                {domain}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
