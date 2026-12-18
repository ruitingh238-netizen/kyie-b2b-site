"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Wrench,
  Disc3,
  Hammer,
  Layers,
  Cog,
  PaintBucket,
  Wind,
  Sprout,
} from "lucide-react";
import { withImageVersion, type NonAllCategory } from "@/data/products";

interface ProductImageProps {
  src: string;
  alt: string;
  model: string;
  category: NonAllCategory;
  size?: "card" | "detail" | "thumb";
  className?: string;
}

function getCategoryIcon(category: NonAllCategory) {
  switch (category) {
    case "Electric Drills":
    case "Impact Drills":
      return Hammer;
    case "Angle Grinders":
    case "Polishers":
    case "Jig Saws":
    case "Grinding & Cutting Tools":
      return Disc3;
    case "Sanders":
      return Layers;
    case "Drywall & Wall Sanders":
      return Wrench;
    case "Multi-Tools & Bench Grinders":
      return Cog;
    case "Mixers":
      return PaintBucket;
    case "Blowers":
      return Wind;
    case "Garden Tools":
      return Sprout;
    default:
      return Wrench;
  }
}

export function ProductImage({
  src,
  alt,
  model,
  category,
  size = "card",
  className = "",
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setHasError(true);
    }
  }, [src]);

  if (hasError) {
    const Icon = getCategoryIcon(category);

    if (size === "thumb") {
      return (
        <div
          role="img"
          aria-label={`${alt} — KYIE Industrial Product Placeholder`}
          className="flex h-full w-full flex-col items-center justify-center rounded border border-kyie-blue/20 bg-gradient-to-br from-[#F4F8FF] via-kyie-blue-tint to-[#E6EFFC] p-1 text-center select-none"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded bg-kyie-blue text-white">
            <Icon className="h-4 w-4" />
          </div>
          <span className="mt-1 font-mono text-[9px] font-black leading-none text-kyie-blue">
            {model}
          </span>
        </div>
      );
    }

    const isDetail = size === "detail";

    return (
      <div
        role="img"
        aria-label={`${alt} — KYIE Industrial Product Placeholder`}
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-kyie-blue/15 bg-gradient-to-br from-[#F4F8FF] via-kyie-blue-tint to-[#E6EFFC] text-center select-none ${
          isDetail ? "min-h-[340px] p-8" : "p-5"
        }`}
      >
        {/* Subtle Industrial Blueprint Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(11, 61, 145, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(11, 61, 145, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Corner Engineering Brackets */}
        <span className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 border-kyie-blue/30" />
        <span className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 border-kyie-blue/30" />
        <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 border-kyie-blue/30" />
        <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 border-kyie-blue/30" />

        <div className="relative z-10 flex flex-col items-center">
          <div
            className={`flex items-center justify-center rounded-xl bg-kyie-blue text-white shadow-md shadow-kyie-blue/20 ring-4 ring-white ${
              isDetail ? "h-20 w-20" : "h-14 w-14"
            }`}
          >
            <Icon className={isDetail ? "h-10 w-10" : "h-7 w-7"} />
          </div>

          <span
            className={`mt-3.5 font-mono font-black tracking-wider text-kyie-blue ${
              isDetail ? "text-2xl" : "text-lg"
            }`}
          >
            Mod. {model}
          </span>

          <span className="mt-1 text-[11px] font-bold uppercase tracking-widest text-slate-600">
            {category}
          </span>

          <span className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-kyie-blue/20 bg-white/90 px-3 py-0.5 text-[10px] font-semibold text-kyie-blue">
            <span className="h-1.5 w-1.5 rounded-full bg-kyie-red" />
            KYIE OEM Series · Photo Ready
          </span>
        </div>
      </div>
    );
  }

  const versionedSrc = withImageVersion(src);

  return (
    <img
      ref={imgRef}
      src={versionedSrc}
      alt={alt}
      loading={size === "detail" ? "eager" : "lazy"}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
