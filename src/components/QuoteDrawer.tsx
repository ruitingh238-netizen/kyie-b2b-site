"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  X,
  Trash2,
  ShoppingBag,
  Send,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Package,
} from "lucide-react";
import { useQuoteBasket } from "@/context/QuoteContext";
import { ProductImage } from "./ProductImage";
import { SITE_CONFIG } from "@/data/site";
import {
  formatProductsList,
  submitWeb3FormsRfq,
  RFQ_THANK_YOU_MESSAGE,
} from "@/lib/web3forms";

const PLUG_STANDARD_OPTIONS = [
  "Euro VDE (230–240V, 50Hz)",
  "UK BS (230V, 50Hz)",
  "US UL (110–120V, 60Hz)",
  "Other",
];

export function QuoteDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    removeItem,
    updateQty,
    clearBasket,
    totalModels,
    totalUnits,
  } = useQuoteBasket();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [targetMarket, setTargetMarket] = useState(PLUG_STANDARD_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  // Reset transient feedback when drawer re-opens with items
  useEffect(() => {
    if (isDrawerOpen && items.length > 0) {
      setSuccessMsg(null);
      setErrorMsg(null);
    }
  }, [isDrawerOpen, items.length]);

  if (!isDrawerOpen) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || items.length === 0) return;

    setIsSending(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const productsList = formatProductsList(
      items.map((item) => ({
        model: item.model,
        shortName: item.shortName,
        qty: item.qty,
      }))
    );

    const result = await submitWeb3FormsRfq({
      name,
      company,
      email,
      targetMarket,
      productsList,
      message,
      botcheck,
    });

    setIsSending(false);

    if (result.ok) {
      clearBasket();
      setSuccessMsg(RFQ_THANK_YOU_MESSAGE);
      setMessage("");
    } else {
      setErrorMsg(
        result.message ||
          "Failed to send RFQ. Please try again or email us directly."
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Quote Basket Drawer"
    >
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        className="fixed inset-0 bg-slate-900/55 backdrop-blur-[1px] transition-opacity"
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-kyie-blue-dark px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-kyie-red text-white">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-black tracking-tight">
                Quote Basket
              </h2>
              <p className="text-xs text-blue-200 tabular-nums">
                {totalModels} {totalModels === 1 ? "model" : "models"} ·{" "}
                {totalUnits.toLocaleString()} pcs total
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearBasket}
                className="rounded px-2.5 py-1 text-xs font-semibold text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close Quote Basket"
              className="rounded-md p-1.5 text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Success Confirmation State */}
          {successMsg ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3 className="mt-3 text-lg font-black text-slate-900">
                RFQ Sent Successfully
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-emerald-900">
                {successMsg}
              </p>
              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  href="/products/"
                  onClick={closeDrawer}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-kyie-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-kyie-blue-dark"
                >
                  <span>Browse More Power Tools</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={closeDrawer}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Close Basket
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            /* Empty Basket State */
            <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-kyie-blue-tint text-kyie-blue">
                <Package className="h-7 w-7" />
              </div>
              <h3 className="mt-4 text-base font-extrabold text-slate-900">
                Your Quote Basket Is Empty
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-600">
                Add one or multiple models from our Products catalog to request
                consolidated FOB Ningbo pricing and 20GP/40HQ container loading.
              </p>
              <Link
                href="/products/"
                onClick={closeDrawer}
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-kyie-red px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-kyie-red-dark transition-colors"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Part 1: Selected Products List */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Selected Models ({totalModels})
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500">
                    Default MOQ: 500 pcs
                  </span>
                </div>

                <ul className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                  {items.map((item) => (
                    <li key={item.model} className="flex items-center gap-3 p-3">
                      <Link
                        href={`/products/${item.model}/`}
                        onClick={closeDrawer}
                        className="h-16 w-16 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white p-1"
                      >
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          model={item.model}
                          category={item.category}
                          size="thumb"
                          className="h-full w-full object-contain"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded bg-kyie-red px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                            {item.model}
                          </span>
                          <span className="text-[11px] font-semibold text-kyie-blue">
                            {item.powerHighlight}
                          </span>
                        </div>
                        <Link
                          href={`/products/${item.model}/`}
                          onClick={closeDrawer}
                          className="mt-1 block truncate text-xs font-bold text-slate-900 hover:text-kyie-blue"
                        >
                          {item.name}
                        </Link>

                        <div className="mt-2 flex items-center gap-2">
                          <label
                            htmlFor={`drawer-qty-${item.model}`}
                            className="text-[11px] font-semibold text-slate-500"
                          >
                            Qty:
                          </label>
                          <input
                            id={`drawer-qty-${item.model}`}
                            type="number"
                            min={1}
                            step={50}
                            value={item.qty}
                            onChange={(e) =>
                              updateQty(
                                item.model,
                                Number.parseInt(e.target.value, 10) || 1
                              )
                            }
                            className="w-24 rounded border border-slate-300 px-2 py-1 text-xs font-bold text-slate-900 tabular-nums focus:border-kyie-blue focus:outline-none focus:ring-1 focus:ring-kyie-blue"
                          />
                          <span className="text-[11px] font-medium text-slate-500">
                            pcs
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.model)}
                        aria-label={`Remove ${item.model} from basket`}
                        className="shrink-0 rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-kyie-red transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Part 2: Bundled RFQ Submission Form (Web3Forms) */}
              <form
                onSubmit={handleSubmit}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 space-y-3.5"
              >
                <div className="border-b border-slate-200 pb-2.5">
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Bundled B2B Quotation Form
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    {SITE_CONFIG.responseTime}
                  </p>
                </div>

                {/* Web3Forms Official Anti-Spam Hidden Honeypot */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {errorMsg && (
                  <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="drawer-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-700"
                    >
                      Name <span className="text-kyie-red">*</span>
                    </label>
                    <input
                      id="drawer-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="drawer-company"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-700"
                    >
                      Company Name <span className="text-kyie-red">*</span>
                    </label>
                    <input
                      id="drawer-company"
                      name="company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company Ltd."
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-700"
                  >
                    Email <span className="text-kyie-red">*</span>
                  </label>
                  <input
                    id="drawer-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="buyer@company.eu"
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="drawer-market"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-700"
                  >
                    Target Market / Plug Standard
                  </label>
                  <select
                    id="drawer-market"
                    name="targetMarket"
                    value={targetMarket}
                    onChange={(e) => setTargetMarket(e.target.value)}
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                  >
                    {PLUG_STANDARD_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="drawer-message"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-700"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="drawer-message"
                    name="message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="OEM logo, Pantone color, CCA vs. 100% Copper motor, or target delivery..."
                    className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-kyie-red px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-kyie-red-dark disabled:cursor-not-allowed disabled:opacity-70"
                >
                  <Send className="h-4 w-4" />
                  <span>{isSending ? "Sending..." : "Send Quote Request"}</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
