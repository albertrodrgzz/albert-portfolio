"use client";

import Image from "next/image";
import { ArrowUpRight, ExternalLink, Images, Layers } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { GithubIcon } from "@/components/icons/SocialIcons";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  onSelect: (project: ProjectCaseStudy) => void;
  variants?: Variants;
}

export default function ProjectCard({
  project,
  onSelect,
  variants,
}: ProjectCardProps) {
  const visibleStack = project.stack.slice(0, 4);
  const remainingStackCount = Math.max(0, project.stack.length - 4);
  const topMetrics = project.metrics.slice(0, 2);
  const captureCount = project.gallery.length;

  return (
    <motion.article
      variants={variants}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/80 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_28px_rgba(16,185,129,0.12)]"
    >
      {/* 1. Imagen superior aspect-video */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-800 bg-neutral-950">
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/30"
        />

        {/* Badge de categoría arriba a la izquierda */}
        <span className="absolute left-3 top-3 rounded-full border border-emerald-500/30 bg-neutral-950/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-400 backdrop-blur-md">
          {project.category}
        </span>

        {/* Badge de capturas arriba a la derecha */}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-neutral-700/80 bg-neutral-950/85 px-2.5 py-1 font-mono text-[11px] text-neutral-200 backdrop-blur-md">
          <Images className="h-3 w-3 text-emerald-400" />
          <span>
            {captureCount} {captureCount === 1 ? "captura" : "capturas"}
          </span>
        </span>
      </div>

      {/* Cuerpo compacto */}
      <div className="flex flex-1 flex-col gap-4 p-5">
        {/* 2. Título + summary limitado a 2 líneas */}
        <div className="flex flex-col gap-1.5">
          <h3 className="font-mono text-lg font-bold text-neutral-100 transition-colors group-hover:text-emerald-300">
            {project.title}
          </h3>
          <p className="line-clamp-2 font-sans text-xs leading-relaxed text-neutral-400 sm:text-sm">
            {project.summary}
          </p>
        </div>

        {/* 3. Fila compacta con los 2 KPIs principales */}
        <div className="grid grid-cols-2 gap-2.5">
          {topMetrics.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col rounded-lg border border-neutral-800/80 bg-neutral-900/50 px-3 py-2"
            >
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                {metric.label}
              </span>
              <span className="font-mono text-sm font-bold text-emerald-400">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        {/* 4. Chips de stack (máximo 4 + badge +N) */}
        <div className="flex flex-wrap items-center gap-1.5">
          {visibleStack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-neutral-800 bg-neutral-900/60 px-2 py-0.5 font-mono text-[11px] text-neutral-300"
            >
              {tech}
            </span>
          ))}
          {remainingStackCount > 0 && (
            <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
              +{remainingStackCount}
            </span>
          )}
        </div>

        {/* 5. Footer con botones */}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-neutral-800/80 pt-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex min-w-[180px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-400 transition-all hover:bg-emerald-500/25 hover:shadow-[0_0_18px_rgba(16,185,129,0.2)]"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Ver capturas y arquitectura</span>
          </button>

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-2 font-mono text-xs font-semibold text-sky-400 transition-colors hover:border-sky-400 hover:bg-sky-500/20"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Demo en Vivo</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-800 bg-neutral-900/80 px-3.5 py-2 font-mono text-xs font-semibold text-neutral-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
