import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Package,
  Truck,
  Wrench,
  FileCheck2,
  MessageCircle,
} from "lucide-react";
import { ALL_PRODUCTS, getProductByModel } from "@/data/products";
import { SITE_CONFIG, SITE_URL, getWhatsAppUrl } from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { ProductImage } from "@/components/ProductImage";
import { AddToQuoteButton } from "@/components/AddToQuoteButton";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({
    model: product.model,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ model: string }>;
}): Promise<Metadata> {
  const { model } = await params;
  const product = getProductByModel(model);
  if (!product) {
    return {
      title: "Product Not Found | KYIE Power Tools",
    };
  }

  const pageUrl = `${SITE_URL}/products/${product.model}/`;

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: product.seoTitle,
      description: product.seoDescription,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ model: string }>;
}) {
  const { model } = await params;
  const product = getProductByModel(model);

  if (!product) {
    notFound();
  }

  const sameCategory = ALL_PRODUCTS.filter(
    (item) =>
      item.model !== product.model && item.category === product.category
  );
  const otherFeatured = ALL_PRODUCTS.filter(
    (item) =>
      item.model !== product.model &&
      item.category !== product.category &&
      item.isFeatured
  );
  const relatedProducts = [...sameCategory, ...otherFeatured].slice(0, 3);

  const whatsappInquiryUrl = getWhatsAppUrl(
    `Hello KYIE Team, I would like to request an FOB Ningbo quotation and container loading details for Mod. ${product.model} (${product.name}).`
  );

  return (
    <div className="bg-white">
      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs text-slate-600 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link href="/" className="hover:text-kyie-blue">
              Home
            </Link>
            <span>/</span>
            <Link href="/products/" className="hover:text-kyie-blue">
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products/?category=${encodeURIComponent(product.category)}`}
              className="hover:text-kyie-blue"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="font-mono font-bold text-kyie-blue">
              Mod. {product.model}
            </span>
          </nav>

          <Link
            href="/products/"
            className="inline-flex items-center gap-1 font-semibold text-kyie-blue hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Catalog</span>
          </Link>
        </div>
      </div>

      {/* Main Product Hero Detail Section */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: High-Res Product Studio Viewer or Deep-Blue Industrial Placeholder */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-10">
              <div className="absolute left-5 top-5 z-20 flex items-center gap-2">
                <span className="rounded bg-kyie-red px-3 py-1 font-mono text-sm font-bold tracking-wide text-white shadow-sm">
                  Mod. {product.model}
                </span>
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

              <div className="flex aspect-square items-center justify-center bg-white pt-8">
                <ProductImage
                  src={product.image}
                  alt={`KYIE ${product.name} Mod. ${product.model}`}
                  model={product.model}
                  category={product.category}
                  size="detail"
                  className="max-h-[440px] w-full object-contain"
                />
              </div>
            </div>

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

          {/* Right Column: Overview, Key Features, Accessories & Primary CTA */}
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

            {/* Primary Inquiry CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <AddToQuoteButton product={product} variant="detail" />

              <Link
                href={`/contact/?model=${encodeURIComponent(product.model)}`}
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

        {/* Full Technical Specification Table */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between border-b-2 border-kyie-blue pb-3">
              <h2 className="text-xl font-black text-slate-900">
                Technical Specification Table — Mod. {product.model}
              </h2>
              <span className="rounded bg-kyie-blue-tint px-2.5 py-1 font-mono text-xs font-bold text-kyie-blue">
                Factory Spec Sheet
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  {product.specs.map((row, index) => (
                    <tr
                      key={row.label}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50/90"}
                    >
                      <th
                        scope="row"
                        className="w-2/5 px-4 py-3.5 font-bold text-slate-700 sm:px-5"
                      >
                        {row.label}
                      </th>
                      <td className="px-4 py-3.5 font-medium text-slate-900 tabular-nums sm:px-5">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* OEM Customization Sidebar */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-lg border border-slate-200 bg-kyie-blue-tint/70 p-6">
              <div className="flex items-center gap-2 text-kyie-blue">
                <Wrench className="h-5 w-5" />
                <h3 className="text-base font-extrabold text-slate-900">
                  OEM / Private Label Options
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-slate-700">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-kyie-blue" />
                  <span>
                    <strong>Branding &amp; Color:</strong> Custom logo plate,
                    rating label, and Pantone-matched housing color.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Package className="mt-0.5 h-4 w-4 shrink-0 text-kyie-blue" />
                  <span>
                    <strong>Packaging:</strong> Retail color box, blow-mold case
                    (BMC), EAN/GS1 barcodes, multilingual EU manuals.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-kyie-blue" />
                  <span>
                    <strong>Motor &amp; Plug:</strong> CCA default or 100%
                    Copper motor upgrade; custom global power cords (EU/VDE,
                    UK/BS, US/UL, SAA, Brazil) &amp; custom lengths (1.8m / 2m /
                    3m / 4m).
                  </span>
                </li>
              </ul>

              <Link
                href={`/contact/?model=${encodeURIComponent(product.model)}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-kyie-blue px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-kyie-blue-dark"
              >
                <span>Request OEM Artwork &amp; Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Related OEM Models */}
      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
              Related KYIE OEM Power Tools
            </h2>
            <Link
              href="/products/"
              className="inline-flex items-center gap-1 text-sm font-bold text-kyie-blue hover:underline"
            >
              <span>View All {ALL_PRODUCTS.length} Models</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.model} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
