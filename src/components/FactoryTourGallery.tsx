"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Camera, ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";

interface FactoryPhoto {
  code: string;
  src: string;
  title: string;
  description: string;
}

const FACTORY_PHOTOS: FactoryPhoto[] = [
  {
    code: "01",
    src: "/images/factory/assembly-line.jpg",
    title: "Standardized Assembly Lines",
    description: "High-efficiency corded & cordless power tool assembly",
  },
  {
    code: "02",
    src: "/images/factory/injection-molding.jpg",
    title: "In-House Injection Molding",
    description:
      "Precision housing production for strict quality & cost control",
  },
  {
    code: "03",
    src: "/images/factory/color-mixing.jpg",
    title: "Custom Color Mixing Workshop",
    description: "Supporting private-label OEM Pantone housing colors",
  },
  {
    code: "04",
    src: "/images/factory/qc-testing.jpg",
    title: "Workstation QC & Testing",
    description: "100% functional & safety inspection before packaging",
  },
  {
    code: "05",
    src: "/images/factory/warehouse.jpg",
    title: "Organized Material & Parts Warehouse",
    description: "Stable component inventory for fast 30-45 day lead times",
  },
  {
    code: "06",
    src: "/images/factory/container-loading.jpg",
    title: "Direct 20GP / 40HQ Container Loading",
    description:
      "Factory-direct export shipments from Ningbo/Shanghai ports",
  },
];

export function FactoryTourGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + FACTORY_PHOTOS.length) % FACTORY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % FACTORY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = activeIndex !== null ? FACTORY_PHOTOS[activeIndex] : null;

  return (
    <section
      aria-labelledby="factory-tour-heading"
      className="border-t border-slate-200 bg-white py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
              <Camera className="h-3.5 w-3.5" />
              Factory Tour Gallery
            </span>
            <h2
              id="factory-tour-heading"
              className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
            >
              Inside Our Yongkang Production &amp; Export Facility
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Click any workshop photo to inspect our assembly lines, in-house
              injection molding, color mixing, workstation QC, material
              warehousing, and container loading operations.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-md border border-kyie-blue/20 bg-kyie-blue-tint px-3 py-1.5 text-xs font-bold text-kyie-blue sm:self-auto">
            <ZoomIn className="h-3.5 w-3.5" />
            Click photo to enlarge
          </span>
        </div>

        {/* 6-Card Workshop Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FACTORY_PHOTOS.map((photo, index) => (
            <article
              key={photo.src}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-kyie-blue/40 hover:shadow-card-hover"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Enlarge ${photo.title}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-kyie-blue"
              >
                <img
                  src={photo.src}
                  alt={`${photo.title} — ${photo.description}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-kyie-red px-2 py-0.5 font-mono text-xs font-extrabold text-white shadow-sm">
                  {photo.code}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-kyie-blue/90 text-white opacity-90 shadow-md transition-all group-hover:scale-110 group-hover:bg-kyie-red group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </button>

              <div className="p-5">
                <h3 className="text-base font-extrabold text-slate-900 group-hover:text-kyie-blue transition-colors">
                  {photo.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {photo.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            onClick={closeLightbox}
            className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm"
          />

          <div className="relative z-10 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/15 bg-slate-900 text-white shadow-2xl">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-kyie-blue-dark px-5 py-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="shrink-0 rounded bg-kyie-red px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                  {activePhoto.code} / 0{FACTORY_PHOTOS.length}
                </span>
                <h3 className="truncate text-sm font-extrabold sm:text-base">
                  {activePhoto.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="rounded-md p-1.5 text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex max-h-[70vh] min-h-[280px] items-center justify-center bg-black p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={`${activePhoto.title} — ${activePhoto.description}`}
                className="max-h-[64vh] w-auto max-w-full rounded object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous factory photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/75 p-2.5 text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-kyie-blue"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next factory photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/75 p-2.5 text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-kyie-blue"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-900 px-5 py-3.5 text-xs text-slate-300">
              <p>{activePhoto.description}</p>
              <span className="font-mono text-[11px] text-slate-400">
                Use ← / → or Esc
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
