import { SITE } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-px flex flex-col gap-6 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono-tight text-sm text-fg">{SITE.name}</p>
          <p className="mt-1 text-xs text-fg-faint">Software Developer · {SITE.location}</p>
        </div>

        <div className="flex gap-5 font-mono-tight text-xs text-fg-muted">
          <a href={SITE.github} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
            GitHub
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
            LinkedIn
          </a>
          <a href={`mailto:${SITE.email}`} className="hover:text-fg">
            Email
          </a>
        </div>
      </div>
      <div className="container-px flex flex-col gap-1 border-t border-border py-5 text-xs text-fg-faint sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} {SITE.name}. All rights reserved.</p>
        <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
      </div>
    </footer>
  );
}
