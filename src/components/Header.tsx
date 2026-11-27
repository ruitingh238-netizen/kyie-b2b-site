"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Mail,
  Phone,
  ExternalLink,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/data/site";
import { useQuoteBasket } from "@/context/QuoteContext";
import { DownloadCatalogButton } from "./CatalogModalProvider";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Products" },
  { href: "/factory/", label: "Factory & OEM" },
  { href: "/contact/", label: "Contact / RFQ" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalModels, openDrawer } = useQuoteBasket();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      {/* Top Industrial B2B Utility Bar */}
      <div className="bg-kyie-blue-dark text-blue-100 text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">
              Factory Direct OEM/ODM · GS / CE / EMC Certified · FOB Ningbo Port
            </span>
          </div>
          <div className="hidden items-center gap-4 md:flex">
            <div className="xl:hidden">
              <DownloadCatalogButton variant="header" />
            </div>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-blue-300" />
              <span>{SITE_CONFIG.email}</span>
            </a>
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-blue-300" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONFIG.alibabaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-amber-300 hover:text-amber-200 transition-colors"
            >
              <span>Alibaba Store</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-kyie-blue rounded-md"
          aria-label="KYIE Power Tools Home"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-0.5 md:flex" aria-label="Main">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-kyie-blue bg-kyie-blue-tint"
                    : "text-slate-700 hover:text-kyie-blue hover:bg-slate-50"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-kyie-red" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Catalog Download + Quote Basket */}
        <div className="hidden items-center gap-2 md:flex">
          <div className="hidden xl:block">
            <DownloadCatalogButton variant="header" />
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open Quote Basket (${totalModels} models)`}
            className="relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-kyie-blue shadow-sm transition-colors hover:border-kyie-blue hover:bg-kyie-blue-tint focus:outline-none focus-visible:ring-2 focus-visible:ring-kyie-blue lg:text-sm"
          >
            <ShoppingBag className="h-4 w-4 text-kyie-blue" />
            <span className="hidden lg:inline">Quote Basket</span>
            <span
              data-testid="quote-basket-badge"
              className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-kyie-red px-1.5 text-[11px] font-extrabold leading-none text-white tabular-nums"
            >
              {totalModels}
            </span>
          </button>

          <Link
            href="/contact/"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-kyie-red px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-kyie-red-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-kyie-red focus-visible:ring-offset-2 lg:px-5 lg:py-2.5 lg:text-sm"
          >
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Actions: Quote Basket + Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open Quote Basket (${totalModels} models)`}
            className="relative inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-kyie-blue hover:bg-kyie-blue-tint"
          >
            <ShoppingBag className="h-5 w-5" />
            <span className="absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-kyie-red px-1 text-[10px] font-extrabold leading-none text-white tabular-nums">
              {totalModels}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100 hover:text-kyie-blue"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-kyie-blue-tint text-kyie-blue border-l-4 border-kyie-red"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <DownloadCatalogButton
              variant="mobile-drawer"
              onTrigger={() => setMobileOpen(false)}
            />
            <Link
              href="/contact/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-kyie-red px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-kyie-red-dark"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <div className="flex flex-col gap-1.5 pt-1 text-xs text-slate-600">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 hover:text-kyie-blue"
              >
                <Mail className="h-3.5 w-3.5 text-kyie-blue" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="inline-flex items-center gap-2 hover:text-kyie-blue"
              >
                <Phone className="h-3.5 w-3.5 text-kyie-blue" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
