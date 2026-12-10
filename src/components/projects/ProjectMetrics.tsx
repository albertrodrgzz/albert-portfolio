import type { ProjectMetric } from "@/types/portfolio";

interface ProjectMetricsProps {
  metrics: ProjectMetric[];
}

export default function ProjectMetrics({ metrics }: ProjectMetricsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div
            key={metric.label}
            className="group/metric relative flex flex-col gap-1.5 rounded-xl border border-neutral-800 bg-neutral-900/60 p-4 transition-all duration-300 hover:border-emerald-500/40 hover:bg-neutral-900/90"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                {metric.label}
              </span>
              <Icon className={`h-4 w-4 ${metric.color}`} />
            </div>
            <span className="font-mono text-2xl font-bold text-neutral-100 sm:text-3xl">
              {metric.value}
            </span>
            <span className="font-sans text-xs text-neutral-400">
              {metric.detail}
            </span>
          </div>
        );
      })}
    </div>
  );
}
