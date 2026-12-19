"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Wrench,
  FileCheck2,
  MessageCircle,
  Crosshair,
} from "lucide-react";
import { withImageVersion, type Product } from "@/data/products";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/site";
import { buildProductImageAlt } from "@/lib/seo";
import { ProductImage } from "@/components/ProductImage";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";

interface ProductDetailHeroClientProps {
  product: Product;
}

export function ProductDetailHeroClient({
  product,
}: ProductDetailHeroClientProps) {
  const hasLaserOption = Boolean(product.laserImage);
  const hasConfigOptions =
    !hasLaserOption &&
    Boolean(product.configOptions && product.configOptions.length >= 2);
  const [laserEnabled, setLaserEnabled] = useState(false);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState(0);

  const activeConfigOption = hasConfigOptions
    ? product.configOptions![selectedOptionIdx] ?? product.configOptions![0]
    : undefined;

  const activeImage =
    hasLaserOption && laserEnabled && product.laserImage
      ? product.laserImage
      : activeConfigOption
        ? activeConfigOption.image
        : product.image;

  const selectedVariant = hasLaserOption
    ? laserEnabled
      ? "With Laser Guide"
      : "Standard (No Laser)"
    : activeConfigOption
      ? activeConfigOption.label
      : undefined;

  const contactHref = selectedVariant
    ? `/contact/?model=${encodeURIComponent(
        product.model
      )}&config=${encodeURIComponent(selectedVariant)}`
    : `/contact/?model=${encodeURIComponent(product.model)}`;

  const whatsappInquiryUrl = getWhatsAppUrl(
    `Hello KYIE Team, I would like to request an FOB Ningbo quotation and container loading details for Mod. ${product.model}${
      selectedVariant ? ` (${selectedVariant})` : ""
    } (${product.name}).`
  );

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left Column: High-Res Product Studio Viewer + Optional Laser Switcher Thumbnails */}
      <div className="lg:col-span-6">
        <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
          <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
            <span className="rounded bg-kyie-red px-3 py-1 font-mono text-sm font-bold tracking-wide text-white shadow-sm">
              Mod. {product.model}
            </span>
            {selectedVariant && (
              <span
                className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-bold shadow-sm ${
                  laserEnabled
                    ? "border-kyie-red/30 bg-red-50 text-kyie-red"
                    : "border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {laserEnabled && (
                  <span className="h-2 w-2 rounded-full bg-kyie-red" />
                )}
                {selectedVariant}
              </span>
            )}
          </div>

          <div className="absolute right-5 top-5 z-20 flex flex-wrap gap-1.5">
            {product.certifications.map((cert) => {
              const isOemOnly = cert === "OEM Available";
              return (
                <span
                  key={cert}
                  className={`rounded border px-2 py-1 text-xs font-extrabold ${
                    isOemOnly
                      ? "border-slate-300 bg-slate-100 text-slate-700"
                      : "border-kyie-blue/25 bg-kyie-blue-tint text-kyie-blue"
                  }`}
                >
                  {cert}
                </span>
              );
            })}
          </div>

          <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-white p-3">
            <ProductImage
              src={activeImage}
              alt={buildProductImageAlt(product, selectedVariant)}
              model={product.model}
              category={product.category}
              size="detail"
              className="h-full w-full object-contain transition-opacity duration-200"
            />
          </div>
        </div>

        {/* Clickable Thumbnails for Standard vs. Laser Guide Variants */}
        {hasLaserOption && product.laserImage && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLaserEnabled(false)}
              className={`flex items-center gap-3 rounded-lg border bg-white p-2.5 text-left transition-all ${
                !laserEnabled
                  ? "border-kyie-blue ring-2 ring-kyie-blue/20 shadow-sm"
                  : "border-slate-200 hover:border-kyie-blue/50"
              }`}
            >
              <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded border border-slate-100 bg-white p-1">
                <img
                  src={withImageVersion(product.image)}
                  alt={buildProductImageAlt(product, "Standard (No Laser)")}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-slate-900">
                  Standard (No Laser)
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Classic Configuration
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setLaserEnabled(true)}
              className={`flex items-center gap-3 rounded-lg border bg-white p-2.5 text-left transition-all ${
                laserEnabled
                  ? "border-kyie-red ring-2 ring-kyie-red/20 shadow-sm"
                  : "border-slate-200 hover:border-kyie-red/50"
              }`}
            >
              <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded border border-slate-100 bg-white p-1">
                <img
                  src={withImageVersion(product.laserImage)}
                  alt={buildProductImageAlt(product, "With Laser Guide")}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-kyie-red" />
                  <span>With Laser Guide</span>
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Built-in Laser Line
                </p>
              </div>
            </button>
          </div>
        )}

        {/* Clickable Thumbnails for Housing / Grip / Series Variants */}
        {hasConfigOptions && product.configOptions && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {product.configOptions.map((option, idx) => {
              const isSelected = idx === selectedOptionIdx;
              const isRed = option.accent === "red";
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => setSelectedOptionIdx(idx)}
                  className={`flex items-center gap-3 rounded-lg border bg-white p-2.5 text-left transition-all ${
                    isSelected
                      ? isRed
                        ? "border-kyie-red ring-2 ring-kyie-red/20 shadow-sm"
                        : "border-kyie-blue ring-2 ring-kyie-blue/20 shadow-sm"
                      : isRed
                        ? "border-slate-200 hover:border-kyie-red/50"
                        : "border-slate-200 hover:border-kyie-blue/50"
                  }`}
                >
                  <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded border border-slate-100 bg-white p-1">
                    <img
                      src={withImageVersion(option.image)}
                      alt={buildProductImageAlt(product, option.label)}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-slate-900">
                      {option.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {option.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Commercial B2B Trade Terms Strip */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Standard MOQ", value: "500 pcs" },
            { label: "Lead Time", value: "45–90 Days" },
            { label: "Packing Qty", value: product.packingQty },
            { label: "Export Port", value: "FOB Ningbo" },
          ].map((term) => (
            <div
              key={term.label}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-3 text-center"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {term.label}
              </p>
              <p className="mt-0.5 text-sm font-extrabold text-kyie-blue tabular-nums">
                {term.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column: Overview, Key Features, Accessories, Laser Toggle & CTAs */}
      <div className="lg:col-span-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-kyie-blue">
            {product.category}
          </span>
          {product.certificateNo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700 border border-emerald-200">
              <FileCheck2 className="h-3.5 w-3.5" />
              Cert No.: {product.certificateNo}
            </span>
          )}
          {!product.certificateNo && product.certificationNote && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700">
              {product.certificationNote}
            </span>
          )}
        </div>

        <h1 className="mt-2.5 text-2xl font-black tracking-tight text-slate-900 sm:text-4xl">
          {product.name}
        </h1>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {product.summary}
        </p>

        {/* Quick Spec Highlights */}
        <div className="mt-5 grid grid-cols-3 gap-3 rounded-lg border border-kyie-blue/15 bg-kyie-blue-tint p-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Power / Rating
            </p>
            <p className="mt-0.5 text-base font-black text-kyie-blue tabular-nums">
              {product.powerHighlight}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              No Load Speed
            </p>
            <p className="mt-0.5 text-sm font-black text-slate-900 tabular-nums sm:text-base">
              {product.speedHighlight}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              N.W. / G.W.
            </p>
            <p className="mt-0.5 text-base font-black text-slate-900 tabular-nums">
              {product.netGrossWeight}
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mt-6">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-900">
            Key Product Features
          </h2>
          <ul className="mt-3 space-y-2.5">
            {product.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-kyie-blue" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Included Standard Accessories */}
        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
            <Package className="h-4 w-4 text-kyie-red" />
            <span>Included Standard Accessories</span>
          </div>
          <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
            {product.includedAccessories.map((acc) => (
              <li
                key={acc}
                className="flex items-start gap-2 text-xs font-medium text-slate-700"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kyie-blue" />
                <span>{acc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* B2B OEM / ODM Configuration Options (when model offers configurable tiers) */}
        {product.oemOptions && product.oemOptions.length > 0 && (
          <div className="mt-4 rounded-lg border border-kyie-blue/20 bg-kyie-blue-tint/70 p-4">
            <div className="flex items-center gap-2 text-sm font-extrabold text-kyie-blue">
              <Wrench className="h-4 w-4 text-kyie-blue" />
              <span>OEM / ODM B2B Configuration Options</span>
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {product.oemOptions.map((opt) => (
                <li
                  key={opt}
                  className="flex items-start gap-2 text-xs font-semibold text-slate-700"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-kyie-red" />
                  <span>{opt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Configuration / Laser Guide Option Switcher */}
        {hasLaserOption && (
          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                Configuration / Laser Guide Option
              </span>
              <span className="font-mono text-[11px] font-bold text-kyie-blue">
                {selectedVariant}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Laser Guide Configuration"
              className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              <button
                type="button"
                role="radio"
                aria-checked={!laserEnabled}
                onClick={() => setLaserEnabled(false)}
                className={`flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                  !laserEnabled
                    ? "border-kyie-blue bg-kyie-blue text-white shadow-sm"
                    : "border-slate-300 bg-white text-slate-700 hover:border-kyie-blue hover:text-kyie-blue"
                }`}
              >
                <span>Standard (No Laser)</span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={laserEnabled}
                onClick={() => setLaserEnabled(true)}
                className={`flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                  laserEnabled
                    ? "border-kyie-red bg-kyie-red text-white shadow-sm"
                    : "border-slate-300 bg-white text-slate-700 hover:border-kyie-red hover:text-kyie-red"
                }`}
              >
                <Crosshair
                  className={`h-4 w-4 ${
                    laserEnabled ? "text-white" : "text-kyie-red"
                  }`}
                />
                <span>With Laser Guide</span>
              </button>
            </div>
          </div>
        )}

        {/* Configuration / Housing Finish Option Switcher */}
        {hasConfigOptions && product.configOptions && (
          <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                {product.configOptionTitle || "OEM Configuration Option"}
              </span>
              <span className="font-mono text-[11px] font-bold text-kyie-blue">
                {selectedVariant}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label={product.configOptionTitle || "OEM Configuration Option"}
              className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {product.configOptions.map((option, idx) => {
                const isSelected = idx === selectedOptionIdx;
                const isRed = option.accent === "red";
                return (
                  <button
                    key={option.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedOptionIdx(idx)}
                    className={`flex items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                      isSelected
                        ? isRed
                          ? "border-kyie-red bg-kyie-red text-white shadow-sm"
                          : "border-kyie-blue bg-kyie-blue text-white shadow-sm"
                        : isRed
                          ? "border-slate-300 bg-white text-slate-700 hover:border-kyie-red hover:text-kyie-red"
                          : "border-slate-300 bg-white text-slate-700 hover:border-kyie-blue hover:text-kyie-blue"
                    }`}
                  >
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Inquiry CTAs */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <AddToQuoteButton
            product={product}
            variant="detail"
            selectedVariant={selectedVariant}
            imageOverride={activeImage}
          />

          <Link
            href={contactHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-kyie-red px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-kyie-red-dark sm:text-base"
          >
            <span>Inquire About This Model</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <a
            href={whatsappInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#25D366] bg-white px-5 py-3.5 text-sm font-bold text-[#15803D] transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Quote</span>
          </a>
        </div>

        <p className="mt-3 text-xs text-slate-500">
          {SITE_CONFIG.responseTime} Payment terms:{" "}
          {SITE_CONFIG.terms.payment}.
        </p>
      </div>
    </div>
  );
}
