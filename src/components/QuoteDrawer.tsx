"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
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
  Container,
  Info,
} from "lucide-react";
import { useQuoteBasket } from "@/context/QuoteContext";
import { ProductImage } from "./ProductImage";
import { buildProductImageAlt } from "@/lib/seo";
import { SITE_CONFIG } from "@/data/site";
import {
  formatProductsList,
  submitWeb3FormsRfq,
  RFQ_THANK_YOU_MESSAGE,
  TARGET_MARKET_PLUG_OPTIONS,
  CUSTOM_PLUG_OPTION,
} from "@/lib/web3forms";
import {
  CONTAINER_CAPACITIES,
  calculateContainerEstimate,
  formatContainerEstimateSummary,
  type ContainerType,
} from "@/lib/container";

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
  const [targetMarket, setTargetMarket] = useState<string>(
    TARGET_MARKET_PLUG_OPTIONS[0]
  );
  const [customPlugSpec, setCustomPlugSpec] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);

  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const estimate = useMemo(() => calculateContainerEstimate(items), [items]);
  const [selectedContainer, setSelectedContainer] =
    useState<ContainerType>("20GP");
  const prevRecommendedRef = useRef<ContainerType>(
    estimate.recommendedContainer
  );

  // Auto-switch active container view when total CBM crosses the 28 CBM (20GP) threshold
  useEffect(() => {
    if (prevRecommendedRef.current !== estimate.recommendedContainer) {
      setSelectedContainer(estimate.recommendedContainer);
      prevRecommendedRef.current = estimate.recommendedContainer;
    }
  }, [estimate.recommendedContainer]);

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

  const capacityCbm = CONTAINER_CAPACITIES[selectedContainer];
  const rawPercent =
    capacityCbm > 0 ? Math.round((estimate.totalCbm / capacityCbm) * 100) : 0;
  const barWidthPercent = Math.min(100, rawPercent);
  const remainingCbm = Math.max(0, capacityCbm - estimate.totalCbm);
  const exceeds40Hq = estimate.totalCbm > CONTAINER_CAPACITIES["40HQ"];
  const exceedsSelected = estimate.totalCbm > capacityCbm;

  let containerHintText = "";
  if (exceeds40Hq) {
    const pct40 = Math.round(
      (estimate.totalCbm / CONTAINER_CAPACITIES["40HQ"]) * 100
    );
    const containersNeeded = Math.ceil(
      estimate.totalCbm / CONTAINER_CAPACITIES["40HQ"]
    );
    containerHintText = `Exceeds 1 × 40HQ (${pct40}% of 68 CBM) — split shipment required (approx. ${containersNeeded} × 40HQ).`;
  } else if (selectedContainer === "20GP" && exceedsSelected) {
    const pct40 = Math.round(
      (estimate.totalCbm / CONTAINER_CAPACITIES["40HQ"]) * 100
    );
    containerHintText = `Exceeds 1 × 20GP (${rawPercent}% of 28 CBM) — upgrade to 40HQ (${pct40}% of 68 CBM).`;
  } else {
    containerHintText = `${rawPercent}% of ${selectedContainer} — approx. ${remainingCbm.toFixed(1)} CBM remaining. Add more models to optimize ocean freight.`;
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
        variant: item.variant,
      }))
    );

    const containerEstimate = formatContainerEstimateSummary(
      estimate,
      selectedContainer
    );

    const result = await submitWeb3FormsRfq({
      name,
      company,
      email,
      targetMarket,
      customPlugSpec:
        targetMarket === CUSTOM_PLUG_OPTION ? customPlugSpec : undefined,
      productsList,
      containerEstimate,
      message,
      botcheck,
    });

    setIsSending(false);

    if (result.ok) {
      clearBasket();
      setSuccessMsg(RFQ_THANK_YOU_MESSAGE);
      setCustomPlugSpec("");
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
            <div className="space-y-5">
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
                  {items.map((item) => {
                    const itemKey = item.itemKey || item.model;
                    const lineEst =
                      estimate.byModel[itemKey] || estimate.byModel[item.model];
                    const isLaser = Boolean(
                      item.variant?.toLowerCase().includes("laser") &&
                        !item.variant?.toLowerCase().includes("no laser")
                    );
                    return (
                      <li key={itemKey} className="p-3">
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/products/${item.model}/`}
                            onClick={closeDrawer}
                            className="h-16 w-16 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-white p-1"
                          >
                            <ProductImage
                              src={item.image}
                              alt={buildProductImageAlt(
                                { model: item.model, name: item.name },
                                item.variant
                              )}
                              model={item.model}
                              category={item.category}
                              size="thumb"
                              className="h-full w-full object-contain"
                            />
                          </Link>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-kyie-red px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                {item.model}
                              </span>
                              <span className="text-[11px] font-semibold text-kyie-blue">
                                {item.powerHighlight}
                              </span>
                              {item.variant && (
                                <span
                                  className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                    isLaser
                                      ? "border border-kyie-red/25 bg-red-50 text-kyie-red"
                                      : "border border-slate-200 bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {isLaser && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-kyie-red" />
                                  )}
                                  {item.variant}
                                </span>
                              )}
                              {lineEst && (
                                <span className="ml-auto text-[11px] font-semibold text-slate-500 tabular-nums">
                                  {lineEst.cartons} ctns ·{" "}
                                  {lineEst.cbm.toFixed(2)} CBM
                                </span>
                              )}
                            </div>
                            <Link
                              href={`/products/${item.model}/`}
                              onClick={closeDrawer}
                              className="mt-1 block truncate text-xs font-bold text-slate-900 hover:text-kyie-blue"
                            >
                              {item.name}
                            </Link>

                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <label
                                htmlFor={`drawer-qty-${itemKey}`}
                                className="text-[11px] font-semibold text-slate-500"
                              >
                                Qty:
                              </label>
                              <input
                                id={`drawer-qty-${itemKey}`}
                                type="number"
                                min={1}
                                step={50}
                                value={item.qty}
                                onChange={(e) =>
                                  updateQty(
                                    itemKey,
                                    Number.parseInt(e.target.value, 10) || 1
                                  )
                                }
                                className="w-24 rounded border border-slate-300 px-2 py-1 text-xs font-bold text-slate-900 tabular-nums focus:border-kyie-blue focus:outline-none focus:ring-1 focus:ring-kyie-blue"
                              />
                              <span className="text-[11px] font-medium text-slate-500">
                                pcs
                              </span>
                              {lineEst && (
                                <span className="text-[10px] text-slate-400">
                                  ({lineEst.pcsPerCarton} pcs/ctn)
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(itemKey)}
                            aria-label={`Remove ${item.model} from basket`}
                            className="shrink-0 rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-kyie-red transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        {lineEst && !lineEst.isFullCarton && (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded bg-amber-50/90 px-2.5 py-1.5 text-[11px] text-amber-900 border border-amber-200/70">
                            <span className="inline-flex items-center gap-1">
                              <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                              <span>
                                Partial carton ({lineEst.pcsPerCarton} pcs/ctn)
                                — round up for full-carton packing
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQty(itemKey, lineEst.roundedFullQty)
                              }
                              className="font-bold text-kyie-blue hover:underline tabular-nums"
                            >
                              Set {lineEst.roundedFullQty} pcs
                            </button>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Part 1.5: 20GP / 40HQ Container Loading Estimator */}
              <section
                aria-label="Container Loading Estimate"
                className="rounded-lg border border-kyie-blue/20 bg-kyie-blue-tint/70 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Container className="h-4 w-4 text-kyie-blue" />
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-kyie-blue">
                      Container Loading Estimate
                    </h3>
                  </div>

                  {/* 20GP / 40HQ Toggle Buttons */}
                  <div
                    role="group"
                    aria-label="Container size selector"
                    className="inline-flex rounded-md border border-slate-200 bg-white p-0.5 shadow-sm"
                  >
                    {(["20GP", "40HQ"] as const).map((type) => {
                      const active = selectedContainer === type;
                      const isRec = estimate.recommendedContainer === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedContainer(type)}
                          className={`rounded px-2.5 py-1 text-[11px] font-bold transition-colors tabular-nums ${
                            active
                              ? "bg-kyie-blue text-white"
                              : "text-slate-600 hover:text-kyie-blue"
                          }`}
                        >
                          {type} ({CONTAINER_CAPACITIES[type]} CBM)
                          {isRec ? " ★" : ""}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 3 KPI Summary Boxes */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="rounded-md border border-slate-200/80 bg-white px-2.5 py-2 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Total Cartons
                    </p>
                    <p className="mt-0.5 text-sm font-black text-slate-900 tabular-nums">
                      {estimate.totalCartons.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200/80 bg-white px-2.5 py-2 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Total Volume
                    </p>
                    <p className="mt-0.5 text-sm font-black text-kyie-blue tabular-nums">
                      {estimate.totalCbm.toFixed(2)} CBM
                    </p>
                  </div>
                  <div className="rounded-md border border-slate-200/80 bg-white px-2.5 py-2 text-center">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Est. Gross Wt.
                    </p>
                    <p className="mt-0.5 text-sm font-black text-slate-900 tabular-nums">
                      {estimate.totalGrossWeightKg.toLocaleString(undefined, {
                        maximumFractionDigits: 1,
                      })}{" "}
                      kg
                    </p>
                  </div>
                </div>

                {/* Visual Load Progress Bar */}
                <div className="mt-3">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="text-slate-700">
                      {selectedContainer} Utilization
                    </span>
                    <span
                      className={`tabular-nums ${
                        exceedsSelected ? "text-kyie-red" : "text-kyie-blue"
                      }`}
                    >
                      {rawPercent}% ({estimate.totalCbm.toFixed(2)} /{" "}
                      {capacityCbm} CBM)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white border border-slate-200">
                    <div
                      className={`h-full transition-all duration-300 ${
                        exceedsSelected ? "bg-kyie-red" : "bg-kyie-blue"
                      }`}
                      style={{ width: `${barWidthPercent}%` }}
                    />
                  </div>
                  <p
                    className={`mt-2 text-[11px] font-semibold leading-snug ${
                      exceeds40Hq || exceedsSelected
                        ? "text-kyie-red"
                        : "text-slate-700"
                    }`}
                  >
                    {containerHintText}
                  </p>
                </div>
              </section>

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
                    className="mt-1 w-full max-w-full rounded-md border border-slate-300 bg-white px-2.5 py-2 text-[13px] sm:px-3 sm:text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                  >
                    {TARGET_MARKET_PLUG_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  {targetMarket === CUSTOM_PLUG_OPTION && (
                    <div className="mt-2">
                      <input
                        id="drawer-custom-plug"
                        name="customPlugSpec"
                        type="text"
                        aria-label="Custom target country, plug type and cord length"
                        value={customPlugSpec}
                        onChange={(e) => setCustomPlugSpec(e.target.value)}
                        placeholder="Please specify target country, plug type & cord length (e.g., 2m / 3m / 4m)"
                        className="w-full rounded-md border border-kyie-blue/40 bg-kyie-blue-tint/25 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                      />
                    </div>
                  )}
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
