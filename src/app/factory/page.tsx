import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Factory,
  Building2,
  Palette,
  Package,
  Cpu,
  PlugZap,
  CheckCircle2,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG, SITE_URL } from "@/data/site";
import { QuickInquiryBar } from "@/components/QuickInquiryBar";
import { FactoryTourGallery } from "@/components/FactoryTourGallery";
import { FactoryCertificationsSection } from "@/components/FactoryCertificationsSection";
import { FullProductLineupGrid } from "@/components/FullProductLineupGrid";

const FACTORY_SEO_TITLE =
  "Factory & OEM/ODM Power Tools Manufacturing | GS/CE/ISO/BSCI Audited - KYIE";
const FACTORY_SEO_DESCRIPTION =
  "Yongkang Kangye Import and Export Co., Ltd. & Zhejiang Relentless Sea Tool Co., Ltd. — ISO 9001, ISO 14001 & amfori BSCI audited power tools factory in China. Custom Pantone housings, CCA/100% Copper motors, global VDE/BS/UL cords & GS/CE compliance.";
const FACTORY_OG_IMAGE = `${SITE_URL}/images/factory/assembly-line.jpg`;

export const metadata: Metadata = {
  title: FACTORY_SEO_TITLE,
  description: FACTORY_SEO_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/factory/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/factory/`,
    title: FACTORY_SEO_TITLE,
    description: FACTORY_SEO_DESCRIPTION,
    images: [
      {
        url: FACTORY_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: "KYIE Power Tools Factory Assembly Line — OEM/ODM China",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FACTORY_SEO_TITLE,
    description: FACTORY_SEO_DESCRIPTION,
    images: [FACTORY_OG_IMAGE],
  },
};

const OEM_CAPABILITIES = [
  {
    code: "01",
    icon: PlugZap,
    title: "Plug & Cord Options",
    subtitle: "Global Standards & Custom Lengths",
    description:
      "Customizable power cords and regional plugs tailored to your market — EU (VDE), UK (BS), US (UL), SAA, Brazil, and custom cord lengths (1.8m / 2m / 3m / 4m) upon request.",
    highlights: [
      "EU (VDE), UK (BS1363) & US (UL) Plugs",
      "SAA, Brazil & Regional Plug Standards",
      "Custom Cord Lengths: 1.8m / 2m / 3m / 4m",
    ],
  },
  {
    code: "02",
    icon: Cpu,
    title: "Motor Configuration",
    subtitle: "Performance & Price Tiering",
    description:
      "Cost-effective CCA (Copper-Clad Aluminum) default for promotional lines, or 100% Copper motor for heavy-duty needs.",
    highlights: [
      "CCA Default (Promo Retail)",
      "100% Pure Copper (Heavy-Duty)",
      "Endurance & Thermal QC Tested",
    ],
  },
  {
    code: "03",
    icon: Package,
    title: "Packaging Solutions",
    subtitle: "Retail & Logistics Ready",
    description:
      "Custom Color Box, Blow-Mold Case (BMC), Kraft Carton, and Supermarket PDQ Display Box.",
    highlights: [
      "Custom Retail Color Box & Kraft",
      "Heavy-Duty Blow-Mold Case (BMC)",
      "Supermarket PDQ Display Box",
    ],
  },
  {
    code: "04",
    icon: Palette,
    title: "Branding & Appearance",
    subtitle: "Private Label Identity",
    description:
      "Custom housing injection colors, private-label nameplates, and logo printing.",
    highlights: [
      "Pantone Housing Injection",
      "Private-Label Rating Nameplate",
      "Custom Molded / Printed Logo",
    ],
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "RFQ & Spec Alignment",
    desc: "Confirm target models, motor tier (CCA / 100% Copper), plug standard, and estimated order volume. Receive FOB Ningbo quotation & loading plan within 12–24 hours.",
  },
  {
    step: "02",
    title: "Sample & OEM Artwork",
    desc: "Approve golden pre-production sample, Pantone housing chips, private-label rating plate, color box dielines, and multilingual EU manuals.",
  },
  {
    step: "03",
    title: "Mass Production & QC",
    desc: "Confirmed with 30% T/T deposit. 45–90 days scheduled factory production with incoming component checks, assembly run-in, and pre-shipment inspection.",
  },
  {
    step: "04",
    title: "Ningbo Port Dispatch",
    desc: "Optimized 20GP / 40HQ loading, full GS/CE/EMC & export compliance documents issued, balance 70% settled against copy of B/L.",
  },
];

export default function FactoryPage() {
  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-gradient-to-br from-kyie-blue-dark via-kyie-blue to-[#0E4CB5] text-white">
        <div className="industrial-grid-bg">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded bg-kyie-red px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Factory &amp; OEM Capabilities
            </span>
            <h1 className="mt-3 max-w-4xl text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
              Integrated Manufacturer &amp; Exporter Built for European B2B
              Supply Chains
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-blue-100 sm:text-base">
              Combining the production strength of{" "}
              <strong className="text-white">{SITE_CONFIG.factoryName}</strong>{" "}
              with the international trade execution of{" "}
              <strong className="text-white">{SITE_CONFIG.companyName}</strong>{" "}
              — delivering compliant, retail-ready power tools directly from
              Yongkang to Ningbo Port.
            </p>
          </div>
        </div>
      </section>

      {/* Dual-Entity Integrated Factory + Trading Structure */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-kyie-red">
            Factory + Trading Integration
          </span>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            One Seamless Partner from Injection Molding to Port Clearance
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Manufacturing Base */}
          <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-kyie-blue text-white">
                <Factory className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-kyie-red">
                  Manufacturing Facility
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {SITE_CONFIG.factoryName}
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Located in Jinyun County, Lishui City, Zhejiang — adjacent to
              Yongkang&apos;s premier power tool and hardware industrial
              cluster. Direct control over motor winding selection, precision
              gear assembly, electrical safety testing, and consistent
              production scheduling.
            </p>
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
              <span className="leading-relaxed">
                <strong className="text-slate-900">
                  Factory Address (Manufacturing Base):
                </strong>{" "}
                {SITE_CONFIG.factoryAddress}
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kyie-blue shrink-0" />
                Dedicated corded &amp; 20V cordless assembly lines
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kyie-blue shrink-0" />
                100% hi-pot, no-load speed &amp; functional safety testing
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kyie-blue shrink-0" />
                Flexible CCA / 100% Copper specification management
              </li>
            </ul>
          </div>

          {/* Export Office */}
          <div className="rounded-xl border border-slate-200 bg-kyie-blue-tint/60 p-7 shadow-card">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-kyie-red text-white">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-kyie-blue">
                  International Export &amp; B2B Accounts
                </span>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {SITE_CONFIG.companyName}
                </h3>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Headquartered at Headquarters Center, Yongkang City, serving
              European supermarket buyers, DIY chain procurement teams, and
              regional wholesalers with rapid English communication and export
              compliance management.
            </p>
            <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-kyie-blue/15 bg-white/90 px-3.5 py-2.5 text-xs text-slate-700">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
              <span className="leading-relaxed">
                <strong className="text-slate-900">
                  Office Address (Sales Office):
                </strong>{" "}
                {SITE_CONFIG.officeAddress}
              </span>
            </div>
            <ul className="mt-5 space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kyie-red shrink-0" />
                Formal RFQ pricing &amp; loading plans in 12–24 hours
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kyie-red shrink-0" />
                OEM artwork coordination &amp; EU technical file support
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-kyie-red shrink-0" />
                Direct 20GP / 40HQ export operations via Ningbo Port
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Full Product Lineup (100+ OEM Models) — 6 Clean Category Entry Cards */}
      <FullProductLineupGrid />

      {/* 6-Photo Workshop & Export Factory Tour Gallery */}
      <FactoryTourGallery />

      {/* OEM / ODM Customization Matrix */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-extrabold uppercase tracking-widest text-kyie-red">
                OEM / ODM Engineering
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
                Complete Private-Label Customization Options
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Tailor every mechanical, electrical, and retail packaging detail
                to meet your target price point and regional compliance
                standards starting from MOQ 500 pcs per model.
              </p>
            </div>
            <Link
              href="/contact/?model=OEM%2FODM+Custom+Program"
              className="inline-flex shrink-0 items-center gap-2 rounded-md bg-kyie-red px-5 py-2.5 text-sm font-bold text-white hover:bg-kyie-red-dark transition-colors"
            >
              <span>Discuss Your OEM Spec</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OEM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <article
                  key={cap.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-kyie-blue/40 hover:shadow-card-hover"
                >
                  <span className="absolute inset-x-0 top-0 h-1 bg-kyie-blue transition-colors group-hover:bg-kyie-red" />

                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-kyie-blue/15 bg-kyie-blue-tint text-kyie-blue">
                        <Icon className="h-6 w-6 stroke-[1.75]" />
                      </div>
                      <span className="rounded bg-kyie-red px-2 py-0.5 font-mono text-xs font-extrabold text-white">
                        {cap.code}
                      </span>
                    </div>

                    <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-kyie-blue">
                      {cap.subtitle}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-slate-900">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {cap.description}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-700">
                    {cap.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-kyie-red" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications, Compliance & Factory Audit */}
      <FactoryCertificationsSection />

      {/* Transparent B2B Order Workflow */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-kyie-red">
              Transparent B2B Terms
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              From First Inquiry to Container Departure
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Standard MOQ 500 pcs · 45–90 Days Lead Time · 30% T/T Deposit, 70%
              Against Copy of B/L
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-card"
              >
                <span className="font-mono text-2xl font-black text-kyie-red">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuickInquiryBar />
    </div>
  );
}
