"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { GithubIcon } from "@/components/icons/SocialIcons";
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
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const totalImages = project.gallery.length;
  const activeSlide = project.gallery[activeIndex] ?? project.gallery[0];

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft" && totalImages > 1) {
        handlePrev();
      } else if (event.key === "ArrowRight" && totalImages > 1) {
        handleNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleNext, handlePrev, onClose, totalImages]);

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
          {/* Galería / Carrusel superior */}
          {activeSlide && (
            <div className="flex flex-col gap-3">
              <div
                className={`relative aspect-video w-full rounded-xl border border-neutral-800 bg-neutral-950 ${
                  isZoomed ? "overflow-auto" : "overflow-hidden"
                }`}
              >
                <div
                  onClick={() => setIsZoomed((prev) => !prev)}
                  title={isZoomed ? "Reducir zoom" : "Ampliar captura"}
                  className={`relative h-full w-full transition-transform duration-300 ${
                    isZoomed
                      ? "origin-top-left scale-[1.75] cursor-zoom-out"
                      : "cursor-zoom-in"
                  }`}
                >
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 1024px"
                    className="object-contain p-1"
                  />
                </div>

                {totalImages > 1 && !isZoomed && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Captura anterior"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/80 text-neutral-200 backdrop-blur-sm transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Siguiente captura"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950/80 text-neutral-200 backdrop-blur-sm transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}

                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    aria-label={isZoomed ? "Reducir zoom" : "Ampliar captura"}
                    className="inline-flex items-center gap-1 rounded-full border border-neutral-700/80 bg-neutral-950/85 px-2.5 py-1 font-mono text-[11px] text-neutral-200 backdrop-blur-sm transition-colors hover:border-emerald-500/60 hover:text-emerald-400"
                  >
                    {isZoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5" />
                        <span>1x</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Zoom</span>
                      </>
                    )}
                  </button>
                  <span className="rounded-full border border-neutral-700/80 bg-neutral-950/85 px-2.5 py-1 font-mono text-[11px] text-neutral-300 backdrop-blur-sm">
                    {activeIndex + 1} / {totalImages}
                  </span>
                </div>
              </div>

              {/* Pie de foto */}
              <p className="font-sans text-xs text-neutral-300 sm:text-sm">
                {activeSlide.caption}
              </p>

              {/* Tira de miniaturas clickeables */}
              {totalImages > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {project.gallery.map((slide, index) => (
                    <button
                      key={slide.src}
                      type="button"
                      onClick={() => {
                        setIsZoomed(false);
                        setActiveIndex(index);
                      }}
                      aria-label={`Ver captura ${index + 1}: ${slide.alt}`}
                      className={`relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg border transition-all sm:w-28 ${
                        index === activeIndex
                          ? "border-emerald-400 ring-1 ring-emerald-400/50"
                          : "border-neutral-800 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="112px"
                        className="object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Resumen breve */}
          <p className="font-sans text-sm leading-relaxed text-neutral-300">
            {project.summary}
          </p>

          {/* Grilla de KPIs */}
          <ProjectMetrics metrics={project.metrics} />

          {/* Flujo de arquitectura en 4 pasos */}
          <ProjectPipeline steps={project.pipeline} />

          {/* Stack completo */}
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

          {/* Botones de acción */}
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
