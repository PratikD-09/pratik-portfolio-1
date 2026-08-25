import Link from "next/link";
import TerminalPanel from "@/components/terminal-panel";
import { SITE } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="container-px border-b border-border pb-14 pt-14 md:pt-20">
      <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-8">
        <div className="fade-up">
          <p className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
            {SITE.location}
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            Pratik Dhandare
          </h1>
          <p className="mt-2 text-lg text-fg-muted sm:text-xl">Software Developer</p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
            I build scalable, performant web applications and production-ready APIs.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-fg-faint">
            Full-stack developer focused on backend architecture, performance optimization
            and modern web applications — MERN, Next.js and TypeScript.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="border border-fg bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              View Projects
            </Link>
            <Link
              href="/#contact"
              className="border border-border px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-border-strong"
            >
              Contact Me
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono-tight text-xs text-fg-faint">
            <a href={SITE.github} target="_blank" rel="noreferrer noopener" className="hover:text-fg">
              GitHub ↗
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-fg"
            >
              LinkedIn ↗
            </a>
            <a href={`mailto:${SITE.email}`} className="hover:text-fg">
              {SITE.email}
            </a>
            <a href={SITE.resumePath} className="hover:text-fg">
              Resume ↓
            </a>
          </div>
        </div>

        <div className="flex justify-start md:justify-end">
          <TerminalPanel />
        </div>
      </div>
    </section>
  );
}
