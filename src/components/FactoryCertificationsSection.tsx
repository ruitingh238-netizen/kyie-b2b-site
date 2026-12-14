"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  BadgeCheck,
  Eye,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Download,
  Printer,
  CheckCircle2,
  Award,
  PlugZap,
  ArrowRight,
} from "lucide-react";
import {
  CERTIFICATE_CATEGORIES,
  FACTORY_CERTIFICATES,
  SUPPLY_CHAIN_BADGES,
  type CertificateCategory,
} from "@/data/certifications";

export function FactoryCertificationsSection() {
  const [activeCategory, setActiveCategory] =
    useState<CertificateCategory>("All Certificates");
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const categoryCounts = useMemo(() => {
    const counts: Record<CertificateCategory, number> = {
      "All Certificates": FACTORY_CERTIFICATES.length,
      "Product Safety & CE": 0,
      "Management Systems": 0,
      "Social & Factory Audit": 0,
      "Partnership & Export Letter": 0,
    };
    for (const cert of FACTORY_CERTIFICATES) {
      counts[cert.category]++;
    }
    return counts;
  }, []);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All Certificates") return FACTORY_CERTIFICATES;
    return FACTORY_CERTIFICATES.filter(
      (cert) => cert.category === activeCategory
    );
  }, [activeCategory]);

  const activeIndex = useMemo(() => {
    if (!lightboxId) return -1;
    return filteredCertificates.findIndex((c) => c.id === lightboxId);
  }, [filteredCertificates, lightboxId]);

  const activeCert =
    activeIndex >= 0 ? filteredCertificates[activeIndex] : null;

  const openLightbox = useCallback((id: string) => {
    setZoom(1);
    setRotation(0);
    setLightboxId(id);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxId(null);
    setZoom(1);
    setRotation(0);
  }, []);

  const showPrev = useCallback(() => {
    if (filteredCertificates.length === 0 || activeIndex < 0) return;
    const nextIdx =
      (activeIndex - 1 + filteredCertificates.length) %
      filteredCertificates.length;
    setZoom(1);
    setRotation(0);
    setLightboxId(filteredCertificates[nextIdx].id);
  }, [filteredCertificates, activeIndex]);

  const showNext = useCallback(() => {
    if (filteredCertificates.length === 0 || activeIndex < 0) return;
    const nextIdx = (activeIndex + 1) % filteredCertificates.length;
    setZoom(1);
    setRotation(0);
    setLightboxId(filteredCertificates[nextIdx].id);
  }, [filteredCertificates, activeIndex]);

  const handleZoomIn = useCallback(
    () => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2)))),
    []
  );
  const handleZoomOut = useCallback(
    () => setZoom((z) => Math.max(0.75, Number((z - 0.25).toFixed(2)))),
    []
  );
  const handleRotateLeft = useCallback(
    () => setRotation((r) => (r - 90 + 360) % 360),
    []
  );
  const handleRotateRight = useCallback(
    () => setRotation((r) => (r + 90) % 360),
    []
  );
  const handleResetView = useCallback(() => {
    setZoom(1);
    setRotation(0);
  }, []);

  const handlePrint = useCallback(() => {
    if (!activeCert) return;
    const printWin = window.open("", "_blank", "noopener,noreferrer");
    if (!printWin) {
      window.print();
      return;
    }
    const safeTitle = activeCert.title.replace(/</g, "&lt;");
    const safeSubtitle = activeCert.subtitle.replace(/</g, "&lt;");
    printWin.document.write(`<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${safeTitle} — KYIE Reference</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 24px; color: #0f172a; text-align: center; }
      h1 { font-size: 16px; margin: 0 0 4px; color: #0B3D91; }
      p { font-size: 12px; margin: 0 0 16px; color: #475569; }
      img { max-width: 100%; max-height: 85vh; border: 1px solid #cbd5e1; }
      .note { margin-top: 12px; font-size: 11px; color: #64748b; }
    </style>
  </head>
  <body>
    <h1>${safeTitle}</h1>
    <p>${safeSubtitle} · ${activeCert.referenceValue}</p>
    <img src="${window.location.origin}${activeCert.image}" alt="${safeTitle}" onload="window.focus(); window.print();" />
    <div class="note">Redacted for Privacy &amp; Security · For Reference Only</div>
  </body>
</html>`);
    printWin.document.close();
  }, [activeCert]);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "+" || e.key === "=") handleZoomIn();
      else if (e.key === "-") handleZoomOut();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert, closeLightbox, showPrev, showNext, handleZoomIn, handleZoomOut]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="border-t border-slate-200 bg-white py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
              <ShieldCheck className="h-4 w-4" />
              Verified Audit &amp; Regulatory Records
            </span>
            <h2
              id="certifications-heading"
              className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
            >
              Certifications, Compliance &amp; Factory Audit
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Inspect our verified European product safety certificates,
              IAF/CNAS-accredited management system standards, amfori BSCI
              social audit report, and joint factory-exporter legal conformity
              declaration.
            </p>
          </div>

          <Link
            href="/contact/?model=Unredacted%20Certificate%20Verification"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-kyie-blue bg-kyie-blue-tint px-4 py-2.5 text-xs font-bold text-kyie-blue transition-colors hover:bg-kyie-blue hover:text-white sm:text-sm lg:self-auto"
          >
            <span>Request Unredacted Originals</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Interactive Filter Tabs with Counter Badges */}
        <div
          role="tablist"
          aria-label="Filter factory certificates by category"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3"
        >
          {CERTIFICATE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                  isSelected
                    ? "bg-kyie-blue text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-kyie-blue/40 hover:text-kyie-blue"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[11px] tabular-nums ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sticky Privacy & Trade Security Disclaimer */}
        <div
          role="note"
          className="sticky top-[98px] z-30 mt-5 flex flex-col justify-between gap-3 rounded-lg border border-kyie-blue/25 bg-kyie-blue-tint/95 px-4 py-3 text-xs text-slate-700 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-2.5 sm:items-center">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-kyie-blue sm:mt-0" />
            <p className="leading-relaxed">
              <strong className="text-kyie-blue">Privacy Notice:</strong>{" "}
              Certificates and reports are shown for reference with sensitive
              registration numbers softly redacted for privacy and trade
              security. Unredacted originals can be verified upon request by
              qualified buyers.
            </p>
          </div>
          <Link
            href="/contact/?model=Unredacted%20Certificate%20Verification"
            className="shrink-0 font-bold text-kyie-red hover:underline"
          >
            Verify Originals →
          </Link>
        </div>

        {/* Responsive 6-Card Certificate Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {filteredCertificates.map((cert) => {
            const isHighlight = Boolean(cert.isHighlight);
            return (
              <article
                key={cert.id}
                className={`group flex flex-col overflow-hidden rounded-xl border bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover ${
                  isHighlight
                    ? "border-kyie-red/50 ring-1 ring-kyie-red/20"
                    : "border-slate-200 hover:border-kyie-blue/40"
                }`}
              >
                {/* Top 3:4 Certificate Thumbnail */}
                <button
                  type="button"
                  onClick={() => openLightbox(cert.id)}
                  aria-label={`View Document: ${cert.title}`}
                  className="relative block aspect-[3/4] w-full overflow-hidden border-b border-slate-200 bg-slate-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-kyie-blue"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} — Redacted Reference`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Subtle Protective Watermark Overlay */}
                  <div className="overlay-watermark absolute inset-0 flex items-center justify-center">
                    <span className="rotate-[-28deg] rounded border border-kyie-blue/15 bg-white/55 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-kyie-blue/55 backdrop-blur-[0.5px]">
                      KYIE VERIFIED · REFERENCE ONLY
                    </span>
                  </div>

                  {/* Top Tag Badge */}
                  <div className="absolute left-3 top-3 right-3 z-10 flex items-start justify-between gap-2">
                    <span
                      className={`rounded px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-white shadow-sm ${
                        isHighlight ? "bg-kyie-red" : "bg-kyie-blue"
                      }`}
                    >
                      {cert.tag}
                    </span>
                    <span className="shrink-0 rounded bg-slate-900/75 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      {cert.code}
                    </span>
                  </div>

                  {/* Bottom Redaction Notice Strip */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-2 bg-slate-900/80 px-3 py-2 text-[10px] font-semibold text-slate-100 backdrop-blur-[2px]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <Lock className="h-3 w-3 shrink-0 text-amber-300" />
                      <span className="truncate">
                        Redacted for Privacy &amp; Security · For Reference Only
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      <ZoomIn className="h-3 w-3" />
                      Zoom
                    </span>
                  </div>
                </button>

                {/* Bottom Metadata Block */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-kyie-blue">
                        {cert.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                        <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                        Verified Base Cert
                      </span>
                    </div>

                    <h3 className="mt-1.5 text-base font-extrabold leading-snug text-slate-900">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {cert.subtitle}
                    </p>

                    {/* Structured Key Metadata */}
                    <dl className="mt-4 space-y-1.5 rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="shrink-0 font-semibold text-slate-500">
                          Issuing Body:
                        </dt>
                        <dd className="text-right font-bold text-slate-800">
                          {cert.issuingBody}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="shrink-0 font-semibold text-slate-500">
                          {cert.referenceLabel}:
                        </dt>
                        <dd className="text-right font-mono font-bold text-kyie-blue">
                          {cert.referenceValue}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="shrink-0 font-semibold text-slate-500">
                          {cert.dateLabel}:
                        </dt>
                        <dd className="text-right font-bold text-slate-800">
                          {cert.dateValue}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-3 text-xs leading-relaxed text-slate-600">
                      <span className="font-bold text-slate-800">
                        {cert.scopeLabel}:{" "}
                      </span>
                      <span>{cert.scopeValue}</span>
                    </div>

                    {/* Highlight Pills */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {cert.highlights.map((hl) => (
                        <span
                          key={hl}
                          className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold ${
                            isHighlight
                              ? "bg-red-50 text-kyie-red border border-kyie-red/20"
                              : "bg-kyie-blue-tint text-kyie-blue border border-kyie-blue/15"
                          }`}
                        >
                          <CheckCircle2 className="h-3 w-3 shrink-0" />
                          {hl}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer CTA */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openLightbox(cert.id)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-md px-4 py-2.5 text-xs font-bold shadow-sm transition-colors ${
                        isHighlight
                          ? "bg-kyie-red text-white hover:bg-kyie-red-dark"
                          : "bg-kyie-blue text-white hover:bg-kyie-blue-dark"
                      }`}
                    >
                      <Eye className="h-4 w-4" />
                      <span>View Document</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Global Supply Chain & Component Endorsement Banner */}
        <div className="mt-12 overflow-hidden rounded-xl border border-kyie-blue/20 bg-gradient-to-r from-kyie-blue-dark via-kyie-blue to-[#1249A8] p-6 text-white shadow-card sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-100">
                <PlugZap className="h-3.5 w-3.5 text-amber-300" />
                Global Supply Chain &amp; Component Endorsement
              </div>
              <h3 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">
                Component-Level Safety &amp; Supply Chain Compliance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100">
                Our manufacturing supply chain features VDE-certified cables
                (DIN EN 50525-2-11) and ASTA Diamond Mark fused plugs (BS
                1363-1) for top-tier electrical safety in global markets.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:max-w-sm lg:justify-end">
              {SUPPLY_CHAIN_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-extrabold tracking-wide text-white backdrop-blur-sm"
                >
                  <Award className="h-3.5 w-3.5 text-amber-300 shrink-0" />
                  <span>{badge}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Certificate Lightbox Modal */}
      {activeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate preview: ${activeCert.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5"
        >
          {/* Backdrop */}
          <div
            onClick={closeLightbox}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-sm"
          />

          {/* Lightbox Window */}
          <div className="relative z-10 flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-white/15 bg-slate-900 text-white shadow-2xl">
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-kyie-blue-dark px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="shrink-0 rounded bg-kyie-red px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                  {activeIndex + 1} / {filteredCertificates.length}
                </span>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-extrabold sm:text-base">
                    {activeCert.title}
                  </h3>
                  <p className="truncate text-[11px] text-blue-200">
                    {activeCert.issuingBody} · {activeCert.referenceValue}
                  </p>
                </div>
              </div>

              {/* Zoom, Rotate, Download, Print & Close Controls */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  aria-label="Zoom out certificate"
                  title="Zoom out (-)"
                  className="rounded-md border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-xs font-bold tabular-nums text-blue-100">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  aria-label="Zoom in certificate"
                  title="Zoom in (+)"
                  className="rounded-md border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleRotateLeft}
                  aria-label="Rotate left 90 degrees"
                  title="Rotate Left"
                  className="rounded-md border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleRotateRight}
                  aria-label="Rotate right 90 degrees"
                  title="Rotate Right"
                  className="rounded-md border border-white/15 bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
                >
                  <RotateCw className="h-4 w-4" />
                </button>

                {(zoom !== 1 || rotation !== 0) && (
                  <button
                    type="button"
                    onClick={handleResetView}
                    className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-bold text-blue-100 hover:bg-white/20"
                  >
                    Reset
                  </button>
                )}

                <a
                  href={activeCert.image}
                  download={`${activeCert.id}-redacted.jpg`}
                  aria-label="Download redacted certificate"
                  title="Download Reference Copy"
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden md:inline">Download</span>
                </a>

                <button
                  type="button"
                  onClick={handlePrint}
                  aria-label="Print certificate"
                  title="Print Reference Copy"
                  className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors"
                >
                  <Printer className="h-4 w-4" />
                  <span className="hidden md:inline">Print</span>
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close certificate lightbox"
                  className="ml-1 rounded-md bg-kyie-red p-2 text-white hover:bg-kyie-red-dark transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable / Interactive Document Viewport */}
            <div className="relative flex flex-1 items-center justify-center overflow-auto bg-slate-950 p-4 sm:p-8">
              <div
                className="relative flex items-center justify-center transition-transform duration-200"
                style={{
                  transform: `scale(${zoom}) rotate(${rotation}deg)`,
                  transformOrigin: "center center",
                }}
              >
                <img
                  src={activeCert.image}
                  alt={`${activeCert.title} — Redacted Reference`}
                  className="max-h-[72vh] w-auto max-w-full rounded border border-white/15 bg-white object-contain shadow-2xl"
                />
                <div className="overlay-watermark pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="rotate-[-28deg] rounded border border-kyie-blue/20 bg-white/45 px-4 py-1.5 font-mono text-xs font-black uppercase tracking-widest text-kyie-blue/45">
                    KYIE VERIFIED · REFERENCE ONLY
                  </span>
                </div>
              </div>

              {filteredCertificates.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous certificate"
                    className="fixed left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-900/85 p-3 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-kyie-blue sm:left-8"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next certificate"
                    className="fixed right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-slate-900/85 p-3 text-white ring-1 ring-white/25 backdrop-blur-sm transition-colors hover:bg-kyie-blue sm:right-8"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Metadata Caption */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-slate-900 px-5 py-3 text-xs text-slate-300">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>
                  <strong className="text-white">
                    {activeCert.scopeLabel}:
                  </strong>{" "}
                  {activeCert.scopeValue}
                </span>
                <span className="text-amber-300">
                  Redacted for Privacy &amp; Security · For Reference Only
                </span>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                ← / → Navigate · + / - Zoom · Esc Close
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
