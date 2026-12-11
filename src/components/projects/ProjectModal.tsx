"use client";

import { useEffect } from "react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { GithubIcon } from "@/components/icons/SocialIcons";
import ProjectGallery from "@/components/projects/ProjectGallery";
import ProjectMetrics from "@/components/projects/ProjectMetrics";
import ProjectPipeline from "@/components/projects/ProjectPipeline";
import type { ProjectCaseStudy } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

function ProjectModalContent({
  project,
  onClose,
}: {
  project: ProjectCaseStudy;
  onClose: () => void;
}) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 shadow-2xl"
      >
        {/* Header del Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-neutral-800 bg-neutral-900/90 px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                {project.category}
              </span>
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-400">
                {project.status}
              </span>
            </div>
            <h3
              id={`modal-title-${project.id}`}
              className="font-mono text-lg font-bold text-neutral-100 sm:text-xl"
            >
              {project.title}
            </h3>
            <p className="font-sans text-xs text-neutral-400 sm:text-sm">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950 text-neutral-400 transition-colors hover:border-emerald-500/50 hover:text-emerald-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Contenido scrollable */}
        <div className="flex flex-col gap-6 overflow-y-auto p-5 sm:p-6">
          <ProjectGallery gallery={project.gallery} />

          <p className="font-sans text-sm leading-relaxed text-neutral-300">
            {project.summary}
          </p>

          <ProjectMetrics metrics={project.metrics} />

          <ProjectPipeline steps={project.pipeline} />

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-neutral-500">
              Stack:
            </span>
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-neutral-800 bg-neutral-900/60 px-2.5 py-1 font-mono text-xs text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-neutral-800 pt-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/50 bg-emerald-500/15 px-5 py-2.5 font-mono text-sm font-semibold text-emerald-400 transition-all hover:bg-emerald-500/25 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Ver Código en GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-5 py-2.5 font-mono text-sm font-semibold text-neutral-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Demo en Vivo</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <ProjectModalContent
          key={project.id}
          project={project}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}
