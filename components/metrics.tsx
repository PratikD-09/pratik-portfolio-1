import { heroMetrics } from "@/data/education";

export default function Metrics() {
  return (
    <section aria-label="Engineering metrics" className="container-px border-b border-border">
      <dl className="grid grid-cols-2 divide-x divide-y divide-border border-l border-border md:grid-cols-4 md:divide-y-0">
        {heroMetrics.map((metric) => (
          <div key={metric.label} className="border-r border-b border-border px-5 py-6 md:border-b-0">
            <dd className="font-mono-tight text-2xl font-medium text-fg sm:text-3xl">
              {metric.value}
            </dd>
            <dt className="mt-1 font-mono-tight text-xs text-fg-faint">{metric.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
