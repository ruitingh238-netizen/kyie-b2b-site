import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Factory,
  Ship,
  CheckCircle2,
  Layers,
  Wrench,
  Cpu,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { QuickInquiryBar } from "@/components/QuickInquiryBar";
import { DownloadCatalogButton } from "@/components/CatalogModalProvider";
import {
  FEATURED_PRODUCTS,
  CATALOG_OVERVIEW_GROUPS,
} from "@/data/products";
import { CORE_METRICS, SITE_CONFIG, SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title:
    "KYIE Power Tools | Factory Direct OEM/ODM Power Tools for European & Global Markets",
  description:
    "Reliable Chinese OEM/ODM power tool manufacturer (Yongkang Kangye / Zhejiang Relentless Sea Tool). GS/CE/EMC certified angle grinders, drywall sanders, 3-in-1 sanders, oscillating tools & 20V lawn mowers. MOQ 500 pcs, FOB Ningbo Port.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title:
      "KYIE Power Tools | Factory Direct OEM/ODM Power Tools for European & Global Markets",
    description:
      "Reliable Chinese OEM/ODM power tool manufacturer (Yongkang Kangye / Zhejiang Relentless Sea Tool). GS/CE/EMC certified angle grinders, drywall sanders, 3-in-1 sanders, oscillating tools & 20V lawn mowers. MOQ 500 pcs, FOB Ningbo Port.",
    images: ["/images/AG12582.jpg"],
  },
};

export default function HomePage() {
  const heroShowcase = [
    FEATURED_PRODUCTS[3], // WS22581 (Top Large Card)
    FEATURED_PRODUCTS[0], // AG12582 (Bottom-Left Card)
    FEATURED_PRODUCTS[1], // SD087 (Bottom-Right Card)
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-kyie-blue-dark via-kyie-blue to-[#0E4CB5] text-white">
        <div className="industrial-grid-bg pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-kyie-red/15 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-100 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-kyie-red" />
                <span>
                  Integrated Factory & Exporter · Yongkang, Zhejiang, China
                </span>
              </div>

              <h1 className="mt-5 text-3xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-[52px]">
                Factory Direct OEM/ODM Power Tools for European &amp; Global
                Markets
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
                Trusted manufacturing partner for European supermarkets, DIY
                chain stores, and regional tool distributors. Full GS, CE, EMC,
                LVD, RoHS &amp; REACH compliance with custom private-label
                engineering and direct Ningbo Port container loading.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-md bg-kyie-red px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition-all hover:bg-kyie-red-dark hover:-translate-y-0.5 sm:text-base"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products/"
                  className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white hover:text-kyie-blue sm:text-base"
                >
                  <span>View Products</span>
                </Link>
              </div>

              {/* Trust Sub-Badges */}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-white/15 pt-6 text-xs font-medium text-blue-100 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Custom Logo, Housing Color &amp; Color Box
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  CCA or 100% Copper Motor Options
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  2m VDE Cord (EU / UK / Global Plugs)
                </span>
              </div>
            </div>

            {/* Right Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-3.5">
                {/* Primary Hero Tool Card: WS22581 Long-Reach Drywall Sander */}
                <Link
                  href={`/products/${heroShowcase[0].model}/`}
                  className="group col-span-2 overflow-hidden rounded-lg border border-transparent bg-white p-4 text-slate-900 shadow-2xl transition-all duration-200 hover:-translate-y-1 hover:border-kyie-red/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-kyie-red px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                      Mod. {heroShowcase[0].model}
                    </span>
                    <span className="text-xs font-bold text-kyie-blue">
                      GS · CE · EMC
                    </span>
                  </div>
                  <div className="my-2 flex h-52 items-center justify-center bg-white p-1 sm:h-56">
                    <img
                      src={heroShowcase[0].image}
                      alt={heroShowcase[0].name}
                      className="h-full w-full scale-105 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-2.5">
                    <div>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-kyie-blue transition-colors">
                        {heroShowcase[0].name}
                      </p>
                      <p className="text-xs text-slate-500">
                        710W · 220mm · Variable Speed
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-kyie-blue transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>

                {/* Two Compact Secondary Cards: AG12582 (Bottom-Left) & SD087 (Bottom-Right) */}
                {heroShowcase.slice(1).map((item) => (
                  <Link
                    key={item.model}
                    href={`/products/${item.model}/`}
                    className="group overflow-hidden rounded-lg border border-transparent bg-white p-3 text-slate-900 shadow-xl transition-all duration-200 hover:-translate-y-1 hover:border-kyie-red/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-kyie-red px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                        {item.model}
                      </span>
                      <span className="text-[10px] font-bold text-kyie-blue">
                        {item.powerHighlight}
                      </span>
                    </div>
                    <div className="my-1.5 flex h-28 items-center justify-center bg-white p-0.5">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full scale-105 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                    <p className="truncate text-xs font-bold text-slate-800 group-hover:text-kyie-blue transition-colors">
                      {item.shortName}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE STRENGTH METRICS BAR */}
      <section
        aria-label="Core B2B Manufacturing Capabilities"
        className="border-b border-slate-200 bg-kyie-blue-tint"
      >
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:divide-x lg:divide-slate-300/80">
            {CORE_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col px-2 py-1 lg:px-6 first:lg:pl-0"
              >
                <span className="text-xl font-black tracking-tight text-kyie-blue tabular-nums sm:text-2xl">
                  {metric.value}
                </span>
                <span className="mt-0.5 text-xs font-bold uppercase tracking-wider text-slate-800">
                  {metric.label}
                </span>
                <span className="mt-0.5 text-xs text-slate-600">
                  {metric.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5. GLOBAL RETAIL PARTNERS */}
      <section
        aria-labelledby="global-partners-heading"
        className="border-b border-slate-200 bg-white py-12 sm:py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
                <span className="h-2 w-2 rounded-sm bg-kyie-red" />
                Trusted by Major European &amp; Global Retailers
              </span>
              <h2
                id="global-partners-heading"
                className="mt-1.5 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
              >
                Global Retail Partners
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-right sm:text-sm">
              Supplying OEM/ODM power tools to leading supermarkets, DIY chains,
              and hardware distributors worldwide.
            </p>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card">
            <img
              src="/images/factory/partners-banner.jpg"
              alt="KYIE Global Retail Partners — Carrefour, Walmart, Lidl, Aldi Süd, OBI, Tesco, Auchan, Metro, Scheppach"
              loading="lazy"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* 3. TOP 5 FEATURED PRODUCTS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
                <span className="h-2 w-2 rounded-sm bg-kyie-red" />
                Top 5 Featured Bestsellers
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                EU-Certified Core Models Ready for Private Label
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Proven high-volume power tools stocked on European DIY shelves.
                Click any model for complete technical specifications, master
                carton dimensions, and GS/CE certificate numbers.
              </p>
            </div>
            <Link
              href="/products/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-kyie-blue px-4 py-2.5 text-sm font-bold text-kyie-blue transition-colors hover:bg-kyie-blue hover:text-white"
            >
              <span>Browse All 53 Models</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PRODUCTS.map((product) => (
              <ProductCard key={product.model} product={product} />
            ))}

            {/* 6th Grid Card: Direct OEM Custom Development Card */}
            <div className="flex flex-col justify-between rounded-lg border-2 border-dashed border-kyie-blue/30 bg-kyie-blue-tint/60 p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded bg-kyie-blue px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  OEM / ODM Program
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                  Building a Full Supermarket Tool Range?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Combine any of our 53 corded &amp; cordless models into a
                  unified private-label line with matched Pantone housings,
                  multilingual retail boxes, and mixed 20GP/40HQ loading.
                </p>
                <ul className="mt-4 space-y-2 text-xs font-semibold text-slate-700">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-kyie-blue" />
                    GS / CE / EMC / RoHS / REACH Files Ready
                  </li>
                  <li className="flex items-center gap-2">
                    <Cpu className="h-4 w-4 text-kyie-blue" />
                    Flexible CCA or 100% Copper Motor Spec
                  </li>
                  <li className="flex items-center gap-2">
                    <Ship className="h-4 w-4 text-kyie-blue" />
                    Direct Container Consolidation at Ningbo Port
                  </li>
                </ul>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href="/factory/"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-kyie-blue px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-kyie-blue-dark"
                >
                  <span>Explore Factory &amp; OEM Options</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.alibabaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:border-kyie-blue hover:text-kyie-blue transition-colors"
                >
                  <span>View Official Alibaba Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FULL PRODUCT CATALOG OVERVIEW */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
              <Layers className="h-3.5 w-3.5" />
              Complete Range Overview
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Full OEM Product Catalog Across 11 Core Categories
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Beyond our Top 5 featured models, KYIE supplies 48 additional
              production-ready power tools with complete technical datasheets
              across electric drills, impact drills, angle grinders, polishers,
              jig saws, sanders, cutting saws, drywall tools, multi-tools,
              mixers, and garden care.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CATALOG_OVERVIEW_GROUPS.map((group) => (
              <div
                key={group.title}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 shadow-card transition-all hover:border-kyie-blue/40 hover:shadow-card-hover"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">
                      {group.title}
                    </h3>
                    <span className="shrink-0 rounded bg-kyie-blue-tint px-2 py-0.5 font-mono text-xs font-bold text-kyie-blue">
                      {group.powerRange}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {group.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.models.map((code) => (
                      <Link
                        key={code}
                        href={`/products/${code}/`}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-kyie-blue hover:bg-kyie-blue hover:text-white"
                      >
                        {code}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href={`/products/?category=${encodeURIComponent(group.category)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-kyie-blue hover:text-kyie-blue-dark"
                  >
                    <span>Filter Category ({group.models.length})</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact/?model=${encodeURIComponent(group.title + " Series")}`}
                    className="text-xs font-bold text-kyie-red hover:underline"
                  >
                    Request Price List
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE KYIE (FACTORY + TRADING ADVANTAGE) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
                <Factory className="h-3.5 w-3.5" />
                Why European Buyers Choose KYIE
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Integrated Factory Control with Export-Ready Execution
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Operating jointly through{" "}
                <strong className="text-slate-900">
                  {SITE_CONFIG.companyName}
                </strong>{" "}
                and our manufacturing base{" "}
                <strong className="text-slate-900">
                  {SITE_CONFIG.factoryName}
                </strong>
                , we eliminate middleman markups while providing responsive
                documentation, compliance verification, and container planning.
              </p>
              <div className="mt-6">
                <Link
                  href="/factory/"
                  className="inline-flex items-center gap-2 rounded-md bg-kyie-blue px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-kyie-blue-dark"
                >
                  <span>Inspect Factory &amp; Compliance Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  icon: Wrench,
                  title: "Full OEM/ODM Customization",
                  desc: "Custom logo, Pantone housing color, retail color box, blow-mold case (BMC), and plug/cord standards.",
                },
                {
                  icon: ShieldCheck,
                  title: "Proven EU Market Compliance",
                  desc: "Active GS, CE, EMC, LVD, RoHS, REACH, and SVHC certifications for European retail chain onboarding.",
                },
                {
                  icon: Cpu,
                  title: "Flexible Motor Engineering",
                  desc: "Cost-effective CCA motor default for promotional price points, or 100% pure copper motor upon request.",
                },
                {
                  icon: Ship,
                  title: "Transparent Terms & Logistics",
                  desc: "Standard MOQ 500 pcs/model, 30% T/T deposit & 70% against copy of B/L, optimized 20GP/40HQ via Ningbo.",
                },
              ].map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="rounded-lg border border-slate-200 bg-slate-50/70 p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-md bg-kyie-blue text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3.5 text-base font-bold text-slate-900">
                      {adv.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {adv.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. 21-PAGE ELECTRONIC CATALOG DOWNLOAD BANNER */}
      <section className="border-t border-slate-200 bg-kyie-blue-tint/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-kyie-blue/15 bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-kyie-blue text-white sm:flex">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-kyie-red px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    21-Page Complete PDF
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-kyie-blue">
                    KYIE Digital Product Brochure
                  </span>
                </div>
                <h2 className="mt-1.5 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
                  Download Full 21-Page Power Tools E-Catalog
                </h2>
                <p className="mt-1 max-w-2xl text-sm text-slate-600">
                  Access complete model specs, carton sizes, N.W./G.W., and
                  GS/CE/EMC certificate details offline or share directly with
                  your purchasing committee.
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <DownloadCatalogButton variant="banner" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM QUICK INQUIRY BAR */}
      <QuickInquiryBar />
    </div>
  );
}
