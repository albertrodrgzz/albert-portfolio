"use client";

import Image from "next/image";
import { ArrowUpRight, Building2, ExternalLink, Sparkles } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { GithubIcon } from "@/components/icons/SocialIcons";
import ProjectDemoCredentials from "@/components/projects/ProjectDemoCredentials";
import ProjectMetrics from "@/components/projects/ProjectMetrics";
import ProjectPipeline from "@/components/projects/ProjectPipeline";
import type { ProjectCaseStudy, ProjectStatusBadge } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  variants?: Variants;
}

const badgeStyles: Record<ProjectStatusBadge["variant"], string> = {
  production:
    "inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400",
  institution:
    "rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-400",
  commercial:
    "inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-400",
};

export default function ProjectCard({ project, variants }: ProjectCardProps) {
  return (
    <motion.article
      variants={variants}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950/80 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_35px_rgba(16,185,129,0.12)]"
    >
      {/* Gradiente ambiental */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-sky-500/10 opacity-40 transition-opacity duration-500 group-hover:opacity-70"
      />

      {/* Cabecera estilo Terminal Window */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 bg-neutral-900/90 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
          <span className="ml-2 font-mono text-xs text-neutral-300">
            {project.terminalHost}
          </span>
        </div>

        {/* Badges de estado del sistema */}
        <div className="flex flex-wrap items-center gap-2">
          {project.badges.map((badge) => (
            <span key={badge.label} className={badgeStyles[badge.variant]}>
              {badge.pulse && (
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              )}
              {badge.label}
            </span>
          ))}
        </div>
      </div>

      {/* Cuerpo del Case Study */}
      <div className="relative z-10 flex flex-col gap-8 p-5 sm:p-8 md:p-10">
        {/* Título & Resumen de Alto Impacto para Reclutadores */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
              {project.platformLabel}
            </span>
            <span className="text-neutral-600">•</span>
            <span className="font-mono text-xs text-neutral-400">
              {project.architectureLabel}
            </span>
          </div>

          <h3 className="font-mono text-2xl font-bold tracking-tight text-neutral-100 sm:text-3xl md:text-4xl">
            {project.title}
          </h3>

          <p className="max-w-3xl font-sans text-sm leading-relaxed text-neutral-300 sm:text-base">
            {project.summary.prefix}
            <strong className="font-semibold text-emerald-400">
              {project.summary.highlight}
            </strong>
            {project.summary.suffix}
          </p>
        </div>

        {/* Captura Principal del Proyecto */}
        {project.image && (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-800/80 bg-neutral-900/50">
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 960px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}

        {/* Métricas Visuales de Ingeniería */}
        <ProjectMetrics metrics={project.metrics} />

        {/* Elemento Visual: Flujo de Verificación en 4 Pasos */}
        <ProjectPipeline
          title={project.pipelineTitle}
          statusLabel={project.pipelineStatusLabel}
          steps={project.pipeline}
        />

        {/* Capacidades Técnicas Centrales */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {project.capabilities.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="group/card flex flex-col gap-2 rounded-xl border border-neutral-800/90 bg-neutral-900/40 p-4 transition-all duration-200 hover:border-emerald-500/30 hover:bg-neutral-900/70"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950 text-emerald-400 transition-colors group-hover/card:border-emerald-500/40">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-sm font-semibold text-neutral-200">
                      {cap.title}
                    </span>
                  </div>
                  <span className="rounded border border-neutral-800 bg-neutral-950/60 px-2 py-0.5 font-mono text-[10px] text-emerald-400/90">
                    {cap.badge}
                  </span>
                </div>
                <p className="font-sans text-xs leading-relaxed text-neutral-400">
                  {cap.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stack Tecnológico Directo */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
            Stack Consolidado:
          </span>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2.5 py-1 font-mono text-xs text-neutral-300 transition-colors hover:border-emerald-500/30 hover:text-emerald-400"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Credenciales Rápidas para Evaluación del Panel (solo si existe demo activa) */}
        {project.demoUrl && project.demoCredentials && (
          <ProjectDemoCredentials credentials={project.demoCredentials} />
        )}

        {/* Botones de Acción */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target={project.demoUrl.startsWith("#") ? undefined : "_blank"}
                rel={
                  project.demoUrl.startsWith("#")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="group inline-flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/15 px-5 py-3 font-mono text-sm font-semibold text-emerald-400 transition-all duration-300 hover:bg-emerald-500/25 hover:shadow-[0_0_24px_rgba(16,185,129,0.25)]"
              >
                <ExternalLink className="h-4 w-4 transition-transform group-hover:scale-110" />
                <span>{project.demoLabel ?? "Probar Demo en Vivo"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-5 py-3 font-mono text-sm font-semibold text-neutral-200 transition-all duration-300 hover:border-emerald-500/40 hover:bg-neutral-800 hover:text-emerald-300"
              >
                <GithubIcon className="h-4 w-4 text-neutral-300 transition-transform group-hover:scale-110 group-hover:text-emerald-400" />
                <span>{project.repoLabel ?? "Ver Código en GitHub"}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>

          {!project.demoUrl && project.institutionalLabel && (
            <span className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-3 py-2 font-mono text-xs text-neutral-400">
              <Building2 className="h-3.5 w-3.5 text-emerald-400" />
              <span>{project.institutionalLabel}</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
