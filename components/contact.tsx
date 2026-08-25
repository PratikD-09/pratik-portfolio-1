import SectionHeading from "@/components/section-heading";
import { SITE } from "@/lib/constants";

const CHANNELS = [
  { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { label: "Phone", value: SITE.phone, href: SITE.phoneHref },
  { label: "GitHub", value: "github.com/PratikD-09", href: SITE.github },
  { label: "LinkedIn", value: "in/pratik-dhandare", href: SITE.linkedin },
];

export default function Contact() {
  return (
    <section id="contact" className="container-px scroll-mt-20 py-16">
      <SectionHeading eyebrow="07 — Contact" title="Contact" />
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <h3 className="max-w-md text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            Let&apos;s build something useful.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-fg-muted">
            Open to software development opportunities, engineering collaborations and
            interesting products.
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {CHANNELS.map((channel) => (
            <div key={channel.label} className="border border-border p-4">
              <dt className="font-mono-tight text-[11px] uppercase tracking-widest text-fg-faint">
                {channel.label}
              </dt>
              <dd className="mt-1.5 truncate">
                <a
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noreferrer noopener" : undefined}
                  className="text-sm text-fg hover:text-accent"
                >
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
