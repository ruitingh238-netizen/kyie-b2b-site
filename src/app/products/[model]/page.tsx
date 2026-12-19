import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Package,
  Truck,
  Wrench,
} from "lucide-react";
import { ALL_PRODUCTS, getProductByModel, withImageVersion } from "@/data/products";
import { SITE_URL } from "@/data/site";
import {
  buildProductBreadcrumbJsonLd,
  buildProductImageAlt,
  buildProductItemPageJsonLd,
  buildProductSeoDescription,
  buildProductSeoTitle,
  serializeJsonLd,
} from "@/lib/seo";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailHeroClient } from "@/components/ProductDetailHeroClient";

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
  const seoTitle = buildProductSeoTitle(product);
  const seoDescription = buildProductSeoDescription(product);
  const ogImageUrl = `${SITE_URL}${withImageVersion(product.image)}`;
  const ogImageAlt = buildProductImageAlt(product);

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: seoTitle,
      description: seoDescription,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 900,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [ogImageUrl],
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

  const itemPageJsonLd = buildProductItemPageJsonLd(product);
  const breadcrumbJsonLd = buildProductBreadcrumbJsonLd(product);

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

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(itemPageJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(breadcrumbJsonLd),
        }}
      />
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
        <ProductDetailHeroClient product={product} />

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
