"use client";

import { useEffect, useState } from "react";

const OUTPUT = [
  "pratik-dhandare",
  "software-developer",
  "",
  "stack:",
  "  next.js",
  "  typescript",
  "  node.js",
  "  postgresql",
  "  react",
  "",
  "status:",
  "  building scalable systems",
];

export default function TerminalPanel() {
  const [visibleLines, setVisibleLines] = useState(OUTPUT.length);
  const [typed, setTyped] = useState("$ whoami");

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const prompt = "$ whoami";
    let i = 0;
    // Intentional: kicks off a client-only typing animation for a decorative
    // terminal; SSR/no-JS users see the fully-revealed static content instead.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisibleLines(0);
    setTyped("");
    const typing = window.setInterval(() => {
      i += 1;
      setTyped(prompt.slice(0, i));
      if (i >= prompt.length) {
        window.clearInterval(typing);
        let line = 0;
        const reveal = window.setInterval(() => {
          line += 1;
          setVisibleLines(line);
          if (line >= OUTPUT.length) window.clearInterval(reveal);
        }, 90);
      }
    }, 55);

    return () => window.clearInterval(typing);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-md border border-border bg-surface font-mono-tight text-[13px] leading-relaxed text-fg-muted"
    >
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
        <span className="h-2 w-2 rounded-full border border-border-strong" />
        <span className="h-2 w-2 rounded-full border border-border-strong" />
        <span className="h-2 w-2 rounded-full border border-border-strong" />
        <span className="ml-2 text-[11px] text-fg-faint">session — pratik@dev</span>
      </div>
      <div className="px-4 py-4">
        <p className="text-fg">
          {typed}
          <span className="caret">▍</span>
        </p>
        <div className="mt-2">
          {OUTPUT.slice(0, visibleLines).map((line, idx) => (
            <p key={idx} className={line === "" ? "h-4" : undefined}>
              {line || "\u00A0"}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
