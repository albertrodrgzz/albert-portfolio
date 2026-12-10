import type { ProjectMetric } from "@/types/portfolio";

interface ProjectMetricsProps {
  metrics: ProjectMetric[];
}

export default function ProjectMetrics({ metrics }: ProjectMetricsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="flex flex-col gap-1 rounded-xl border border-neutral-800 bg-neutral-900/60 p-3.5"
        >
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            {metric.label}
          </span>
          <span className="font-mono text-lg font-bold text-emerald-400 sm:text-xl">
            {metric.value}
          </span>
        </div>
      ))}
    </div>
  );
}
