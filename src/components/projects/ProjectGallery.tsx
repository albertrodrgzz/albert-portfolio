"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";
import type { ProjectGalleryItem } from "@/types/portfolio";

interface ProjectGalleryProps {
  gallery: ProjectGalleryItem[];
}

export default function ProjectGallery({ gallery }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const totalImages = gallery.length;
  const activeSlide = gallery[activeIndex] ?? gallery[0];

  const handlePrev = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const handleNext = useCallback(() => {
    setIsZoomed(false);
    setActiveIndex((prev) => (prev + 1) % totalImages);
  }, [totalImages]);

  useEffect(() => {
    if (totalImages <= 1) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, totalImages]);

  if (!activeSlide) return null;

  return (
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
          {gallery.map((slide, index) => (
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
  );
}
