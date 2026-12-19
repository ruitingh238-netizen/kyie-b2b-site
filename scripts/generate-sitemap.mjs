import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_TS = path.join(ROOT, "src", "data", "site.ts");
const PRODUCTS_TS = path.join(ROOT, "src", "data", "products.ts");
const OUT_SITEMAP = path.join(ROOT, "public", "sitemap.xml");

function getSiteUrl() {
  const siteContent = fs.readFileSync(SITE_TS, "utf-8");
  const match = siteContent.match(/export const SITE_URL = "([^"]+)"/);
  return match ? match[1].replace(/\/+$/, "") : "https://kangyehardwaretool.com";
}

function getSortedProducts() {
  const content = fs.readFileSync(PRODUCTS_TS, "utf-8");

  const sortMatch = content.match(
    /export const PRODUCT_SORT_ORDER: Record<string, number> = \{([\s\S]*?)\};/
  );
  const sortOrder = new Map();
  if (sortMatch) {
    for (const m of sortMatch[1].matchAll(/([A-Za-z0-9]+):\s*(\d+)/g)) {
      sortOrder.set(m[1], Number(m[2]));
    }
  }

  const rawMatch = content.match(
    /const RAW_PRODUCTS: Array<Omit<Product, "sortOrder">> = \[([\s\S]*?)\n\];/
  );
  if (!rawMatch) {
    throw new Error("Could not locate RAW_PRODUCTS in src/data/products.ts");
  }

  const blocks = rawMatch[1].split(/\n\s*\{\s*\n\s*model:\s*"/).slice(1);
  const products = [];
  for (const block of blocks) {
    const model = block.split('"', 1)[0];
    const isFeatured = /isFeatured:\s*true/.test(block.slice(0, 400));
    products.push({
      model,
      isFeatured,
      sortOrder: sortOrder.get(model) ?? 999,
    });
  }

  // Deduplicate defensively and sort ascending by sortOrder
  const unique = Array.from(
    new Map(products.map((p) => [p.model, p])).values()
  ).sort((a, b) => a.sortOrder - b.sortOrder);

  return unique;
}

function xmlEscape(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function main() {
  const siteUrl = getSiteUrl();
  const products = getSortedProducts();
  const today = new Date().toISOString().slice(0, 10);

  const staticRoutes = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/products/", changefreq: "weekly", priority: "0.9" },
    { path: "/factory/", changefreq: "monthly", priority: "0.8" },
    { path: "/contact/", changefreq: "monthly", priority: "0.8" },
  ];

  const entries = [
    ...staticRoutes.map((route) => ({
      loc: `${siteUrl}${route.path}`,
      lastmod: today,
      changefreq: route.changefreq,
      priority: route.priority,
    })),
    ...products.map((product) => ({
      loc: `${siteUrl}/products/${product.model}/`,
      lastmod: today,
      changefreq: "monthly",
      priority: product.isFeatured ? "0.8" : "0.7",
    })),
  ];

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (entry) =>
        `  <url>\n    <loc>${xmlEscape(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    ),
    "</urlset>",
    "",
  ];

  fs.writeFileSync(OUT_SITEMAP, lines.join("\n"), "utf-8");
  console.log(
    `[generate-sitemap] Wrote ${entries.length} URLs (${staticRoutes.length} core pages + ${products.length} products) to public/sitemap.xml.`
  );
}

main();
