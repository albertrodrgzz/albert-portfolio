import { Activity } from "lucide-react";
import type { ProjectPipelineStep } from "@/types/portfolio";

interface ProjectPipelineProps {
  title: string;
  statusLabel: string;
  steps: ProjectPipelineStep[];
}

export default function ProjectPipeline({
  title,
  statusLabel,
  steps,
}: ProjectPipelineProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-neutral-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-200">
            {title}
          </span>
        </div>
        <span className="font-mono text-[11px] text-emerald-400">
          {statusLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((flow) => {
          const Icon = flow.icon;
          return (
            <div
              key={flow.step}
              className="relative flex flex-col gap-2 rounded-lg border border-neutral-800/70 bg-neutral-950/60 p-3.5 transition-all hover:border-emerald-500/30"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs font-bold text-emerald-400">
                  {flow.step}
                </span>
                <Icon className="h-4 w-4 text-neutral-400" />
              </div>
              <span className="font-mono text-xs font-semibold text-neutral-200">
                {flow.title}
              </span>
              <p className="font-sans text-[11px] leading-relaxed text-neutral-400">
                {flow.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
