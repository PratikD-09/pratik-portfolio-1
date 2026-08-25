export default function SectionHeading({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="mb-8 flex items-baseline gap-3">
      <span className="font-mono-tight text-xs uppercase tracking-widest text-fg-faint">
        {eyebrow}
      </span>
      <span className="h-px flex-1 bg-border" aria-hidden="true" />
      <h2 className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">{title}</h2>
    </div>
  );
}
