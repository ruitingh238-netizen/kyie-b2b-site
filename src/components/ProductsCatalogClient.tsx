"use client";

import React, { Suspense, useCallback, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  ALL_PRODUCTS,
  LINEUP_GROUPS,
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { ProductCard } from "./ProductCard";

function normalizeForSearch(value: string): string {
  return value.toLowerCase().replace(/,/g, "").replace(/\s+/g, " ").trim();
}

function normalizeCompact(value: string): string {
  return value.toLowerCase().replace(/[\s,]+/g, "");
}

function productMatchesQuery(product: Product, rawQuery: string): boolean {
  const trimmed = rawQuery.trim();
  if (!trimmed) return true;

  const haystackRaw = [
    product.model,
    product.name,
    product.shortName,
    product.category,
    product.powerHighlight,
    product.voltageHighlight,
    product.speedHighlight,
    product.certificateNo || "",
    product.certifications.join(" "),
    product.summary,
    product.keyFeatures.join(" "),
    (product.oemOptions || []).join(" "),
    product.specs.map((s) => `${s.label} ${s.value}`).join(" "),
  ].join(" ");

  const haystackNormalized = normalizeForSearch(haystackRaw);
  const haystackCompact = normalizeCompact(haystackRaw);

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return tokens.every((token) => {
    const tNorm = normalizeForSearch(token);
    const tCompact = normalizeCompact(token);
    return (
      haystackNormalized.includes(tNorm) || haystackCompact.includes(tCompact)
    );
  });
}

function CatalogQuerySync({
  onSync,
}: {
  onSync: (payload: {
    groupId: string | null;
    category: ProductCategory | null;
  }) => void;
}) {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");
  const initialGroupParam = searchParams.get("group");

  useEffect(() => {
    const resolvedCategoryParam =
      initialCategoryParam === "Sanders & Polishers"
        ? "Sanders"
        : initialCategoryParam;

    if (
      initialGroupParam &&
      LINEUP_GROUPS.some((g) => g.id === initialGroupParam)
    ) {
      onSync({ groupId: initialGroupParam, category: null });
      return;
    }

    if (
      resolvedCategoryParam &&
      PRODUCT_CATEGORIES.includes(resolvedCategoryParam as ProductCategory)
    ) {
      onSync({
        groupId: null,
        category: resolvedCategoryParam as ProductCategory,
      });
    }
  }, [initialGroupParam, initialCategoryParam, onSync]);

  return null;
}

export function ProductsCatalogClient() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleQuerySync = useCallback(
    ({
      groupId,
      category,
    }: {
      groupId: string | null;
      category: ProductCategory | null;
    }) => {
      if (groupId) {
        setActiveGroupId(groupId);
        setActiveCategory("All");
      } else if (category) {
        setActiveGroupId(null);
        setActiveCategory(category);
      }
    },
    []
  );

  const activeGroup = useMemo(() => {
    if (!activeGroupId) return null;
    return LINEUP_GROUPS.find((g) => g.id === activeGroupId) ?? null;
  }, [activeGroupId]);

  const searchMatchedProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => productMatchesQuery(p, searchQuery));
  }, [searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      All: searchMatchedProducts.length,
      "Electric Drills": 0,
      "Impact Drills": 0,
      "Angle Grinders": 0,
      Polishers: 0,
      "Jig Saws": 0,
      Sanders: 0,
      "Grinding & Cutting Tools": 0,
      "Drywall & Wall Sanders": 0,
      "Multi-Tools & Bench Grinders": 0,
      Mixers: 0,
      Blowers: 0,
      "Garden Tools": 0,
    };
    for (const product of searchMatchedProducts) {
      counts[product.category]++;
    }
    return counts;
  }, [searchMatchedProducts]);

  const filteredProducts = useMemo(() => {
    let base = searchMatchedProducts;
    if (activeGroup) {
      base = searchMatchedProducts.filter((p) =>
        activeGroup.categories.includes(p.category)
      );
    } else if (activeCategory !== "All") {
      base = searchMatchedProducts.filter((p) => p.category === activeCategory);
    }
    return [...base].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [searchMatchedProducts, activeGroup, activeCategory]);

  const hasActiveFilter =
    activeCategory !== "All" ||
    activeGroup !== null ||
    searchQuery.trim().length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense fallback={null}>
        <CatalogQuerySync onSync={handleQuerySync} />
      </Suspense>
      {/* Wide Real-Time Search Bar + Linked Category Tabs */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:p-6">
        {/* Wide Real-Time Search Input (Above Category Tabs) */}
        <div className="relative w-full">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-kyie-blue" />
          <input
            type="text"
            aria-label="Search OEM power tool catalog"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by model (e.g. WS22581), tool name, or power (e.g. 710W)..."
            className="w-full rounded-lg border-2 border-slate-300 bg-white py-3.5 pl-12 pr-11 text-sm font-medium text-slate-900 shadow-sm placeholder:text-slate-400 transition-colors focus:border-kyie-blue focus:outline-none focus:ring-4 focus:ring-kyie-blue/10 sm:text-base"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-kyie-red hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Filter Header */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <SlidersHorizontal className="h-4 w-4 text-kyie-blue" />
            <span>
              Filter by Product Category (All {ALL_PRODUCTS.length} OEM Models)
            </span>
          </div>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={() => {
                setActiveGroupId(null);
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="text-xs font-bold text-kyie-red hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="mt-3 flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = activeGroup
              ? category !== "All" && activeGroup.categories.includes(category)
              : activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveGroupId(null);
                  setActiveCategory(category);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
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
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Showing{" "}
          <strong className="text-slate-900">{filteredProducts.length}</strong>{" "}
          OEM power tool {filteredProducts.length === 1 ? "model" : "models"}
          {activeGroup ? (
            <>
              {" "}
              in <strong className="text-kyie-blue">{activeGroup.title}</strong>
            </>
          ) : (
            activeCategory !== "All" && (
              <>
                {" "}
                in <strong className="text-kyie-blue">{activeCategory}</strong>
              </>
            )
          )}
          {searchQuery.trim() && (
            <>
              {" "}
              matching{" "}
              <strong className="font-mono text-kyie-red">
                &ldquo;{searchQuery.trim()}&rdquo;
              </strong>
            </>
          )}
          <span className="ml-2 text-xs text-slate-400">
            · Click any model for full Spec Table &amp; accessories
          </span>
        </p>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => {
              setActiveGroupId(null);
              setActiveCategory("All");
              setSearchQuery("");
            }}
            className="text-xs font-bold text-kyie-red hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Unified Product Grid — Every Model Has a Dedicated Detail Page */}
      {filteredProducts.length > 0 ? (
        <section className="mt-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.model}
                product={product}
                showFeaturedBadge
              />
            ))}
          </div>
        </section>
      ) : (
        <div className="mt-12 rounded-xl border border-slate-200 bg-slate-50 px-6 py-14 text-center">
          <p className="text-base font-extrabold text-slate-900">
            No power tool models matched
            {searchQuery.trim() ? ` "${searchQuery.trim()}"` : ""}
            {activeGroup
              ? ` in ${activeGroup.title}`
              : activeCategory !== "All"
              ? ` in ${activeCategory}`
              : ""}
          </p>
          <p className="mt-1.5 text-sm text-slate-600">
            Try clearing your search keyword or switching back to All
            categories, or contact our team for custom ODM models.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveGroupId(null);
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="rounded-md bg-kyie-blue px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-kyie-blue-dark transition-colors"
            >
              Reset Filters
            </button>
            <Link
              href="/contact/"
              className="rounded-md bg-kyie-red px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-kyie-red-dark transition-colors"
            >
              Send Custom ODM Inquiry
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
