"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import {
  ALL_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductsCatalogClient() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");

  const validInitialCategory: ProductCategory =
    initialCategoryParam &&
    PRODUCT_CATEGORIES.includes(initialCategoryParam as ProductCategory)
      ? (initialCategoryParam as ProductCategory)
      : "All";

  const [activeCategory, setActiveCategory] =
    useState<ProductCategory>(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (
      initialCategoryParam &&
      PRODUCT_CATEGORIES.includes(initialCategoryParam as ProductCategory)
    ) {
      setActiveCategory(initialCategoryParam as ProductCategory);
    }
  }, [initialCategoryParam]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      All: ALL_PRODUCTS.length,
      Drills: 0,
      "Grinding & Cutting Tools": 0,
      "Sanders & Polishers": 0,
      "Drywall & Wall Sanders": 0,
      "Multi-Tools & Bench Grinders": 0,
      Mixers: 0,
      "Garden Tools": 0,
    };
    for (const product of ALL_PRODUCTS) {
      counts[product.category]++;
    }
    return counts;
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    return ALL_PRODUCTS.filter((p) => {
      const matchesCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchesSearch =
        !normalizedQuery ||
        p.model.toLowerCase().includes(normalizedQuery) ||
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.shortName.toLowerCase().includes(normalizedQuery) ||
        p.category.toLowerCase().includes(normalizedQuery) ||
        p.powerHighlight.toLowerCase().includes(normalizedQuery) ||
        (p.certificateNo &&
          p.certificateNo.toLowerCase().includes(normalizedQuery));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, normalizedQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Filter & Search Bar */}
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
            <SlidersHorizontal className="h-4 w-4 text-kyie-blue" />
            <span>Filter by Product Category (All 25 OEM Models)</span>
          </div>

          {/* Model Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search model, power, or cert (e.g. ID1387)..."
              className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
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
          {activeCategory !== "All" && (
            <>
              {" "}
              in <strong className="text-kyie-blue">{activeCategory}</strong>
            </>
          )}
          <span className="ml-2 text-xs text-slate-400">
            · Click any model for full Spec Table &amp; accessories
          </span>
        </p>

        {(activeCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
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
        <div className="mt-12 rounded-lg border border-slate-200 bg-slate-50 px-6 py-14 text-center">
          <p className="text-base font-bold text-slate-900">
            No power tool models matched &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Looking for a specific OEM power tool not listed here? Contact our
            engineering team for ODM sourcing and tooling options.
          </p>
          <div className="mt-5 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Show All 25 Models
            </button>
            <Link
              href="/contact/"
              className="rounded-md bg-kyie-red px-4 py-2 text-sm font-bold text-white hover:bg-kyie-red-dark"
            >
              Send Custom ODM Inquiry
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
