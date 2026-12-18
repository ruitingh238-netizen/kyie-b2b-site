import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ExternalLink, Ship } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/data/site";
import { FEATURED_PRODUCTS } from "@/data/products";

export function Footer() {
  return (
    <footer className="bg-kyie-blue-dark text-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Factory */}
          <div className="space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-blue-200/90">
              Factory-direct OEM/ODM power tool manufacturer & exporter serving
              European DIY retail chains, supermarkets, and regional
              distributors.
            </p>
            <div className="space-y-1 text-xs text-blue-200/80 border-t border-white/10 pt-3">
              <p className="font-semibold text-white">
                {SITE_CONFIG.companyName}
              </p>
              <p>Factory: {SITE_CONFIG.factoryName}</p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["GS", "CE", "EMC", "LVD", "RoHS", "REACH"].map((cert) => (
                <span
                  key={cert}
                  className="rounded border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-bold tracking-wider text-white"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Featured Bestsellers */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Top 5 Bestsellers
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FEATURED_PRODUCTS.map((product) => (
                <li key={product.model}>
                  <Link
                    href={`/products/${product.model}/`}
                    className="group flex items-center gap-2 text-blue-200 hover:text-white transition-colors"
                  >
                    <span className="rounded bg-kyie-red/90 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white group-hover:bg-kyie-red">
                      {product.model}
                    </span>
                    <span className="truncate">{product.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Navigation & Trade
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/products/"
                  className="hover:text-white transition-colors"
                >
                  Full Product Catalog (53 Models)
                </Link>
              </li>
              <li>
                <Link
                  href="/factory/"
                  className="hover:text-white transition-colors"
                >
                  Factory, OEM/ODM & Compliance
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="hover:text-white transition-colors"
                >
                  Request a B2B Quotation (RFQ)
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_CONFIG.alibabaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:text-amber-200"
                >
                  <span>Visit Official Alibaba Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Export Office */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white">
              Export Sales Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-blue-200">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.phoneDisplay} (WhatsApp / Tel)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
                <span className="leading-relaxed">
                  <strong className="text-white">Office Address:</strong>{" "}
                  {SITE_CONFIG.officeAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
                <span className="leading-relaxed">
                  <strong className="text-white">Factory Address:</strong>{" "}
                  {SITE_CONFIG.factoryAddress}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Ship className="mt-0.5 h-4 w-4 shrink-0 text-blue-300" />
                <span>Direct 20GP / 40HQ Export via {SITE_CONFIG.port}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pb-10 pt-6 text-xs text-blue-300/80 sm:flex-row sm:pb-2 sm:pr-48">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights
            reserved.
          </p>
          <p>
            MOQ 500 pcs · 30% T/T Deposit · 70% Against Copy of B/L · FOB Ningbo
          </p>
        </div>
      </div>
    </footer>
  );
}
