import { Activity } from "lucide-react";
import type { ProjectPipelineStep } from "@/types/portfolio";

interface ProjectPipelineProps {
  steps: ProjectPipelineStep[];
}

export default function ProjectPipeline({ steps }: ProjectPipelineProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-4">
      <div className="flex items-center gap-2 border-b border-neutral-800/80 pb-2.5">
        <Activity className="h-4 w-4 text-emerald-400" />
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-200">
          Arquitectura &amp; Flujo del Sistema
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((flow) => (
          <div
            key={flow.step}
            className="flex flex-col gap-1.5 rounded-lg border border-neutral-800/70 bg-neutral-950/60 p-3"
          >
            <span className="inline-flex h-6 w-fit items-center justify-center rounded border border-emerald-500/30 bg-emerald-500/10 px-2 font-mono text-[11px] font-bold text-emerald-400">
              {flow.step}
            </span>
            <span className="font-mono text-xs font-semibold text-neutral-200">
              {flow.title}
            </span>
            <p className="font-sans text-[11px] leading-relaxed text-neutral-400">
              {flow.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
