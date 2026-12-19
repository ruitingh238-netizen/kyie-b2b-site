import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ALL_PRODUCTS, LINEUP_GROUPS, withImageVersion } from "@/data/products";

export function FullProductLineupGrid() {
  const groupsWithCounts = LINEUP_GROUPS.map((group) => {
    const count = ALL_PRODUCTS.filter((product) =>
      group.categories.includes(product.category)
    ).length;
    return { ...group, count };
  });

  return (
    <section
      aria-labelledby="full-lineup-heading"
      className="border-y border-slate-200 bg-slate-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-kyie-red">
              <span className="h-2 w-2 rounded-sm bg-kyie-red" />
              Complete OEM/ODM Product Range
            </span>
            <h2
              id="full-lineup-heading"
              className="mt-2 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl"
            >
              Full Product Lineup (100+ OEM Models)
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Select any core category below to explore GS/CE/EMC certified
              best-sellers and factory-direct OEM configurations ready for
              European &amp; global retail programs.
            </p>
          </div>
          <Link
            href="/products/"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-md border border-kyie-blue bg-white px-4 py-2.5 text-xs font-bold text-kyie-blue shadow-sm transition-colors hover:bg-kyie-blue hover:text-white sm:self-auto sm:text-sm"
          >
            <span>Explore Online Catalog</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 6 Clean Category Entry Cards (Desktop 3×2, Mobile 2 Columns) */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {groupsWithCounts.map((group) => (
            <Link
              key={group.id}
              href={group.href}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-kyie-blue hover:shadow-card-hover"
            >
              <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-slate-100 bg-white p-3">
                <img
                  src={withImageVersion(group.image)}
                  alt={`KYIE ${group.title} — ${group.subtitle} OEM Power Tools China`}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <h3 className="text-sm font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-kyie-blue sm:text-lg">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {group.subtitle}
                  </p>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3">
                  <span className="rounded bg-kyie-blue-tint px-2 py-0.5 text-[11px] font-bold text-kyie-blue tabular-nums sm:text-xs">
                    {group.count} Models
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-kyie-blue transition-transform group-hover:translate-x-0.5 sm:text-sm">
                    <span>View</span>
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
