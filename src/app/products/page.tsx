import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { QuickInquiryBar } from "@/components/QuickInquiryBar";
import { SITE_URL } from "@/data/site";

export const metadata: Metadata = {
  title:
    "OEM Power Tools Catalog | Drills, Angle Grinders, Jig Saws & Sanders | KYIE",
  description:
    "Browse 63 GS/CE/EMC & cETLus certified OEM/ODM power tools from KYIE (Yongkang Kangye): electric drills, impact drills, angle grinders, rotary polishers, jig saws, circular saws, sanders, drywall sanders, oscillating tools, electric blowers, 20V lawn mowers & mixers. MOQ 500 pcs.",
  alternates: {
    canonical: `${SITE_URL}/products/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/products/`,
    title:
      "OEM Power Tools Catalog | Drills, Angle Grinders, Jig Saws & Sanders | KYIE",
    description:
      "Browse 63 GS/CE/EMC & cETLus certified OEM/ODM power tools from KYIE (Yongkang Kangye): electric drills, impact drills, angle grinders, rotary polishers, jig saws, circular saws, sanders, drywall sanders, oscillating tools, electric blowers, 20V lawn mowers & mixers. MOQ 500 pcs.",
  },
};

export default function ProductsPage() {
  return (
    <div className="bg-white">
      {/* Page Hero Banner */}
      <section className="bg-kyie-blue-dark text-white">
        <div className="industrial-grid-bg">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded bg-kyie-red px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Product Center
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              OEM/ODM Power Tools Catalog
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm text-blue-100 sm:text-base">
              Engineered for European supermarkets, DIY chain stores, and
              regional distributors. Filter across 12 core categories, review
              detailed GS/CE/EMC &amp; cETLus technical datasheets for all 63
              models, and request factory-direct FOB Ningbo pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Catalog */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
            Loading KYIE OEM product catalog...
          </div>
        }
      >
        <ProductsCatalogClient />
      </Suspense>

      <QuickInquiryBar />
    </div>
  );
}
