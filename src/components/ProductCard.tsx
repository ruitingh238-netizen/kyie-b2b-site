import React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Gauge, Star } from "lucide-react";
import type { Product } from "@/data/products";
import { buildProductImageAlt } from "@/lib/seo";
import { ProductImage } from "./ProductImage";
import { AddToQuoteButton } from "./AddToQuoteButton";

interface ProductCardProps {
  product: Product;
  showFeaturedBadge?: boolean;
}

export function ProductCard({
  product,
  showFeaturedBadge = false,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-kyie-blue/40 hover:shadow-card-hover">
      {/* Top Studio Image Canvas */}
      <Link
        href={`/products/${product.model}/`}
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-3"
      >
        {/* Industrial Red Model Badge */}
        <div className="absolute left-3.5 top-3.5 z-20 flex items-center gap-1.5">
          <span className="rounded bg-kyie-red px-2.5 py-1 font-mono text-xs font-bold tracking-wide text-white shadow-sm">
            Mod. {product.model}
          </span>
          {showFeaturedBadge && product.isFeatured && (
            <span className="inline-flex items-center gap-1 rounded bg-kyie-blue px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
              <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
              Top 5
            </span>
          )}
        </div>

        {/* Certification Pills */}
        <div className="absolute right-3.5 top-3.5 z-20 flex flex-wrap justify-end gap-1">
          {product.certifications.map((cert) => {
            const isOemOnly = cert === "OEM Available";
            return (
              <span
                key={cert}
                className={`rounded border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  isOemOnly
                    ? "border-slate-300 bg-slate-100 text-slate-700"
                    : "border-kyie-blue/20 bg-kyie-blue-tint text-kyie-blue"
                }`}
              >
                {cert}
              </span>
            );
          })}
        </div>

        <ProductImage
          src={product.image}
          alt={buildProductImageAlt(product)}
          model={product.model}
          category={product.category}
          size="card"
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />

        {product.laserImage && (
          <span className="absolute bottom-3 left-3.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-kyie-red/25 bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-kyie-red shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-kyie-red" />
            Optional Laser
          </span>
        )}
      </Link>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-kyie-blue">
          {product.category}
        </p>

        <Link href={`/products/${product.model}/`} className="mt-1.5 block">
          <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-kyie-blue transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Key Technical Highlights */}
        <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-md bg-slate-50 p-2.5 border border-slate-100">
          <div className="flex items-center gap-1.5 text-xs text-slate-700">
            <Zap className="h-3.5 w-3.5 shrink-0 text-kyie-red" />
            <span className="font-semibold tabular-nums truncate">
              {product.powerHighlight}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-700">
            <Gauge className="h-3.5 w-3.5 shrink-0 text-kyie-blue" />
            <span className="truncate font-medium tabular-nums">
              {product.speedHighlight}
            </span>
          </div>
          <div className="col-span-2 flex items-center gap-1.5 border-t border-slate-200/70 pt-1.5 text-[11px] text-slate-600">
            <ShieldCheck
              className={`h-3.5 w-3.5 shrink-0 ${
                product.certificationNote ? "text-slate-400" : "text-emerald-600"
              }`}
            />
            <span className="truncate">
              {product.voltageHighlight}
              {product.certificateNo
                ? ` · Cert: ${product.certificateNo}`
                : ` · ${product.certifications.join(" / ")}`}
            </span>
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-5 flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
          <Link
            href={`/products/${product.model}/`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-kyie-blue hover:text-kyie-blue-dark transition-colors"
          >
            <span>Full Specs</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <AddToQuoteButton product={product} variant="card" />
        </div>
      </div>
    </article>
  );
}
