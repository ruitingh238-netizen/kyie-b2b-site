import {
  PRODUCT_IMAGE_VERSION,
  withImageVersion,
  type Product,
} from "@/data/products";
import { SITE_CONFIG, SITE_URL } from "@/data/site";

export const HOME_SEO_TITLE =
  "KYIE | Factory Direct OEM/ODM Power Tools Manufacturer China (GS/CE Certified)";

export const HOME_SEO_DESCRIPTION =
  "Direct OEM/ODM power tools factory in China for European supermarkets & global distributors. GS, CE, EMC, RoHS certified drywall sanders, angle grinders, drills, saws & mixers. Low MOQ & FOB Ningbo shipping.";

export const DEFAULT_OG_IMAGE_URL = `${SITE_URL}/images/WS22581.jpg?v=${PRODUCT_IMAGE_VERSION}`;

export function isProductUncertified(product: Product): boolean {
  return (
    Boolean(product.certificationNote) ||
    product.certifications.every((c) => c === "OEM Available")
  );
}

export function buildProductSeoTitle(product: Product): string {
  return `${product.model} ${product.name} | OEM Power Tools Manufacturer - KYIE`;
}

export function buildProductSeoDescription(product: Product): string {
  const complianceText = isProductUncertified(product)
    ? "Certification available upon project / OEM request."
    : `${product.certifications.join("/")} certified.`;

  return `KYIE Mod. ${product.model} ${product.name} (${product.powerHighlight}, ${product.voltageHighlight}, ${product.speedHighlight}, ${product.packingQty}). ${complianceText} Factory-direct OEM/ODM private label, custom color & global cords. MOQ 500 pcs, FOB Ningbo.`;
}

export function buildProductImageAlt(
  product: Pick<Product, "model" | "name">,
  variant?: string
): string {
  return `KYIE ${product.model} ${product.name}${variant ? ` (${variant})` : ""} OEM China`;
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_CONFIG.companyName,
    alternateName: [
      "KYIE",
      "KYIE Professional Power Tools",
      SITE_CONFIG.factoryName,
    ],
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: DEFAULT_OG_IMAGE_URL,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phoneRaw,
    sameAs: [SITE_CONFIG.alibabaUrl],
    description:
      "Factory-direct OEM/ODM power tools manufacturer and exporter in Zhejiang, China supplying European supermarkets, DIY retail chains, and global distributors.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Room 506, Jinsong Building, Headquarters Center",
      addressLocality: "Yongkang City",
      addressRegion: "Zhejiang Province",
      addressCountry: "CN",
    },
    department: {
      "@type": "Organization",
      name: SITE_CONFIG.factoryName,
      url: `${SITE_URL}/factory/`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "No. 9 Xinye Road, Xinbi Street, Jinyun County",
        addressLocality: "Lishui City",
        addressRegion: "Zhejiang Province",
        addressCountry: "CN",
      },
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: SITE_CONFIG.phoneRaw,
        email: SITE_CONFIG.email,
        areaServed: ["EU", "GB", "US", "AU", "Worldwide"],
        availableLanguage: ["English", "Chinese"],
      },
    ],
  };
}

export function buildProductItemPageJsonLd(product: Product) {
  const pageUrl = `${SITE_URL}/products/${product.model}/`;
  const primaryImageUrl = `${SITE_URL}${withImageVersion(product.image)}`;

  return {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": `${pageUrl}#webpage`,
    name: buildProductSeoTitle(product),
    url: pageUrl,
    description: buildProductSeoDescription(product),
    inLanguage: "en",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: primaryImageUrl,
      width: 1200,
      height: 900,
      caption: buildProductImageAlt(product),
    },
    breadcrumb: {
      "@id": `${pageUrl}#breadcrumb`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildProductBreadcrumbJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/products/${product.model}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_URL}/products/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category,
        item: `${SITE_URL}/products/?category=${encodeURIComponent(product.category)}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: `Mod. ${product.model}`,
        item: `${SITE_URL}/products/${product.model}/`,
      },
    ],
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
