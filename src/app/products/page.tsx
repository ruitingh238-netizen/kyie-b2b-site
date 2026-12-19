import React from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";
import { QuickInquiryBar } from "@/components/QuickInquiryBar";
import { PRODUCT_IMAGE_VERSION } from "@/data/products";
import { SITE_URL } from "@/data/site";

const PRODUCTS_SEO_TITLE =
  "OEM Power Tools Catalog (69 Models) | Drills, Grinders, Sanders & Saws - KYIE";
const PRODUCTS_SEO_DESCRIPTION =
  "Explore 69 factory-direct OEM/ODM power tools from KYIE China: drywall sanders, angle grinders, electric & impact drills, polishers, jig saws, circular saws, blowers & 20V lawn mowers. GS/CE/EMC & cETLus options, MOQ 500 pcs, FOB Ningbo.";
const PRODUCTS_OG_IMAGE = `${SITE_URL}/images/AG12582.jpg?v=${PRODUCT_IMAGE_VERSION}`;

export const metadata: Metadata = {
  title: PRODUCTS_SEO_TITLE,
  description: PRODUCTS_SEO_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/products/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/products/`,
    title: PRODUCTS_SEO_TITLE,
    description: PRODUCTS_SEO_DESCRIPTION,
    images: [
      {
        url: PRODUCTS_OG_IMAGE,
        width: 1200,
        height: 900,
        alt: "KYIE OEM/ODM Power Tools Catalog — Drills, Grinders, Sanders & Saws",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PRODUCTS_SEO_TITLE,
    description: PRODUCTS_SEO_DESCRIPTION,
    images: [PRODUCTS_OG_IMAGE],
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
              detailed GS/CE/EMC &amp; cETLus technical datasheets for all 69
              models, and request factory-direct FOB Ningbo pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Catalog (SSG renders all 69 cards directly in HTML) */}
      <ProductsCatalogClient />

      <QuickInquiryBar />
    </div>
  );
}
