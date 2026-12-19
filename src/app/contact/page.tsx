import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Clock,
  Building2,
  Ship,
  MessageCircle,
} from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { ContactFaqAccordion } from "@/components/ContactFaqAccordion";
import { SITE_CONFIG, SITE_URL, getWhatsAppUrl } from "@/data/site";
import { DEFAULT_OG_IMAGE_URL } from "@/lib/seo";

const CONTACT_SEO_TITLE =
  "Contact KYIE | Request OEM/ODM Power Tools Quotation (RFQ) - FOB Ningbo";
const CONTACT_SEO_DESCRIPTION =
  "Request factory-direct FOB Ningbo pricing, GS/CE/EMC compliance files & 20GP/40HQ container loading plans from Yongkang Kangye Import and Export Co., Ltd. Direct sales office & Zhejiang factory support within 12–24 hours.";

export const metadata: Metadata = {
  title: CONTACT_SEO_TITLE,
  description: CONTACT_SEO_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/contact/`,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact/`,
    title: CONTACT_SEO_TITLE,
    description: CONTACT_SEO_DESCRIPTION,
    images: [
      {
        url: DEFAULT_OG_IMAGE_URL,
        width: 1200,
        height: 900,
        alt: "Contact KYIE Power Tools — Request B2B OEM/ODM Quotation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: CONTACT_SEO_TITLE,
    description: CONTACT_SEO_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE_URL],
  },
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50">
      {/* Page Banner */}
      <section className="bg-kyie-blue-dark text-white">
        <div className="industrial-grid-bg">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <span className="inline-flex items-center gap-1.5 rounded bg-kyie-red px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Contact &amp; RFQ Desk
            </span>
            <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Get a Factory Direct Power Tool Quotation
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm text-blue-100 sm:text-base">
              Connect directly with our export sales team in Yongkang, China.{" "}
              {SITE_CONFIG.responseTime}
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Layout: Left Contact Info / Right B2B RFQ Form */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Complete Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-7">
              <h2 className="text-lg font-black text-slate-900">
                Direct Export Contact Details
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Integrated Manufacturer &amp; Exporter — Serving EU &amp; Global
                B2B Importers
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-kyie-blue-tint text-kyie-blue">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Company &amp; Factory
                    </p>
                    <p className="mt-0.5 font-bold text-slate-900">
                      {SITE_CONFIG.companyName}
                    </p>
                    <p className="text-xs text-slate-600">
                      Factory: {SITE_CONFIG.factoryName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-kyie-blue-tint text-kyie-blue">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Export Sales Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-0.5 block font-bold text-kyie-blue hover:underline break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-kyie-blue-tint text-kyie-blue">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telephone / WhatsApp
                    </p>
                    <a
                      href={`tel:${SITE_CONFIG.phoneRaw}`}
                      className="mt-0.5 block font-bold text-slate-900 hover:text-kyie-blue"
                    >
                      {SITE_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#15803D] hover:underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Start Instant WhatsApp Chat</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-kyie-blue-tint text-kyie-red">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Office Address (Sales Office)
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-kyie-blue">
                      {SITE_CONFIG.companyName}
                    </p>
                    <p className="mt-0.5 text-slate-700 leading-relaxed">
                      {SITE_CONFIG.officeAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-kyie-blue-tint text-kyie-red">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Factory Address (Manufacturing Base)
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-kyie-blue">
                      {SITE_CONFIG.factoryName}
                    </p>
                    <p className="mt-0.5 text-slate-700 leading-relaxed">
                      {SITE_CONFIG.factoryAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Alibaba Official Store Button */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <a
                  href={SITE_CONFIG.alibabaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-kyie-blue px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-kyie-blue-dark"
                >
                  <span>Visit Official Alibaba Store</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Commercial Terms Summary Box */}
            <div className="rounded-xl border border-kyie-blue/20 bg-kyie-blue-tint p-6">
              <div className="flex items-center gap-2 text-sm font-extrabold text-kyie-blue">
                <Clock className="h-4 w-4" />
                <span>Standard B2B Trade Terms</span>
              </div>
              <dl className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between gap-2 border-b border-kyie-blue/10 pb-2">
                  <dt className="font-semibold text-slate-600">Standard MOQ</dt>
                  <dd className="font-bold text-slate-900">
                    {SITE_CONFIG.terms.moq}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-kyie-blue/10 pb-2">
                  <dt className="font-semibold text-slate-600">Lead Time</dt>
                  <dd className="font-bold text-slate-900">
                    {SITE_CONFIG.terms.leadTime}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-kyie-blue/10 pb-2">
                  <dt className="font-semibold text-slate-600">Payment Term</dt>
                  <dd className="font-bold text-slate-900 text-right">
                    {SITE_CONFIG.terms.payment}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="inline-flex items-center gap-1 font-semibold text-slate-600">
                    <Ship className="h-3.5 w-3.5 text-kyie-blue" />
                    Export Port
                  </dt>
                  <dd className="font-bold text-slate-900">
                    {SITE_CONFIG.terms.port}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: Interactive B2B RFQ Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                  Loading RFQ form...
                </div>
              }
            >
              <ContactFormClient />
            </Suspense>
          </div>
        </div>
      </section>

      {/* B2B Procurement FAQ Accordion */}
      <ContactFaqAccordion />
    </div>
  );
}
