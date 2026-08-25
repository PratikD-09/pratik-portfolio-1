import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import ThemeToggle from "@/components/theme-toggle";
import MobileNav from "@/components/mobile-nav";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur supports-[backdrop-filter]:bg-bg/70">
      <div className="container-px relative flex h-14 items-center justify-between">
        <Link
          href="/"
          className="font-mono-tight text-[13px] font-medium uppercase tracking-wide text-fg"
        >
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer noopener"
            className="text-sm text-fg-muted transition-colors hover:text-fg"
          >
            GitHub
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="text-sm text-fg-muted transition-colors hover:text-fg"
          >
            LinkedIn
          </a>
          <a
            href={SITE.resumePath}
            className="border border-border px-3 py-1.5 text-sm text-fg transition-colors hover:border-border-strong"
          >
            Resume
          </a>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
