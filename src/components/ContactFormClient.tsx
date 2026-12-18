"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  Send,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  AlertCircle,
  ShoppingBag,
} from "lucide-react";
import { getAllModelOptions, getProductByModel } from "@/data/products";
import { getWhatsAppUrl } from "@/data/site";
import { useQuoteBasket } from "@/context/QuoteContext";
import {
  formatProductsList,
  submitWeb3FormsRfq,
  RFQ_THANK_YOU_MESSAGE,
  TARGET_MARKET_PLUG_OPTIONS,
  CUSTOM_PLUG_OPTION,
  formatTargetMarketSelection,
} from "@/lib/web3forms";
import {
  calculateContainerEstimate,
  formatContainerEstimateSummary,
} from "@/lib/container";

interface RfqFormState {
  name: string;
  company: string;
  email: string;
  targetModel: string;
  estimatedQuantity: string;
  targetMarket: string;
  customPlugSpec: string;
  message: string;
}

const QUANTITY_OPTIONS = [
  "500–1,000 pcs (Standard MOQ)",
  "1,000–3,000 pcs",
  "1 × 20GP Container",
  "1 × 40HQ Container",
  "Annual Supermarket / DIY Chain Program",
  "Sample Evaluation First",
];

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const modelParam = searchParams.get("model") || "";
  const configParam = searchParams.get("config") || "";
  const qtyParam = searchParams.get("qty") || "";

  const modelOptions = getAllModelOptions();
  const { items: basketItems, clearBasket, openDrawer } = useQuoteBasket();

  const [form, setForm] = useState<RfqFormState>({
    name: "",
    company: "",
    email: "",
    targetModel: modelParam,
    estimatedQuantity: qtyParam || "500–1,000 pcs (Standard MOQ)",
    targetMarket: TARGET_MARKET_PLUG_OPTIONS[0],
    customPlugSpec: "",
    message: configParam ? `Preferred Configuration: ${configParam}` : "",
  });

  const [includeBasket, setIncludeBasket] = useState(true);
  const [botcheck, setBotcheck] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedProductsText, setSubmittedProductsText] = useState<
    string | null
  >(null);

  useEffect(() => {
    if (modelParam) {
      setForm((prev) => ({ ...prev, targetModel: modelParam }));
    }
    if (configParam) {
      setForm((prev) => ({
        ...prev,
        message: prev.message || `Preferred Configuration: ${configParam}`,
      }));
    }
    if (qtyParam) {
      setForm((prev) => ({ ...prev, estimatedQuantity: qtyParam }));
    }
  }, [modelParam, configParam, qtyParam]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildProductsListForSubmit = (): string => {
    const lines: Array<{
      model: string;
      shortName: string;
      qty: number | string;
      variant?: string;
    }> = [];

    const trimmedTarget = form.targetModel.trim();
    if (trimmedTarget) {
      const matched = getProductByModel(trimmedTarget);
      lines.push({
        model: matched ? matched.model : trimmedTarget,
        shortName: matched ? matched.shortName : "",
        qty: form.estimatedQuantity,
        variant:
          matched && configParam && matched.model.toLowerCase() === modelParam.toLowerCase()
            ? configParam
            : undefined,
      });
    }

    if (includeBasket && basketItems.length > 0) {
      for (const b of basketItems) {
        if (b.model.toLowerCase() !== trimmedTarget.toLowerCase()) {
          lines.push({
            model: b.model,
            shortName: b.shortName,
            qty: b.qty,
            variant: b.variant,
          });
        }
      }
    }

    return formatProductsList(lines);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setErrorMsg(null);

    const productsList = buildProductsListForSubmit();
    const containerEstimate =
      includeBasket && basketItems.length > 0
        ? formatContainerEstimateSummary(
            calculateContainerEstimate(basketItems)
          )
        : undefined;

    const result = await submitWeb3FormsRfq({
      name: form.name,
      company: form.company,
      email: form.email,
      targetMarket: form.targetMarket,
      customPlugSpec:
        form.targetMarket === CUSTOM_PLUG_OPTION
          ? form.customPlugSpec
          : undefined,
      productsList,
      containerEstimate,
      message: form.message,
      botcheck,
    });

    setIsSending(false);

    if (result.ok) {
      if (includeBasket && basketItems.length > 0) {
        clearBasket();
      }
      setSubmittedProductsText(productsList);
    } else {
      setErrorMsg(
        result.message ||
          "Unable to send RFQ right now. Please try again or reach us via WhatsApp."
      );
    }
  };

  if (submittedProductsText !== null) {
    const resolvedTargetMarket = formatTargetMarketSelection(
      form.targetMarket,
      form.customPlugSpec
    );
    const whatsappSummary = [
      `KYIE B2B RFQ from ${form.company} (${form.name})`,
      `Email: ${form.email}`,
      `Target Market / Plug: ${resolvedTargetMarket}`,
      `Products:\n${submittedProductsText}`,
      form.message ? `Notes: ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return (
      <div className="rounded-xl border border-emerald-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-700">
              RFQ Dispatched via Web3Forms
            </span>
            <h2 className="mt-1 text-xl font-black text-slate-900">
              {RFQ_THANK_YOU_MESSAGE}
            </h2>
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800">
          {`Subject: New B2B RFQ from ${form.company}\nTarget Market: ${resolvedTargetMarket}\n\nProducts:\n${submittedProductsText}`}
        </pre>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={getWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1EBE5D]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Follow Up on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedProductsText(null);
              setForm((prev) => ({ ...prev, message: "" }));
            }}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Submit Another RFQ</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8"
    >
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

      <div className="border-b border-slate-100 pb-4">
        <span className="inline-flex rounded bg-kyie-red px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
          B2B RFQ Form
        </span>
        <h2 className="mt-2 text-2xl font-black text-slate-900">
          Request a Factory Direct Quotation
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Share your target model, quantity, and market standard for a formal
          FOB Ningbo quotation and 20GP/40HQ loading calculation.
        </p>
      </div>

      {modelParam && (
        <div className="mt-4 flex items-center justify-between rounded-md border border-kyie-blue/25 bg-kyie-blue-tint px-3.5 py-2.5 text-xs font-semibold text-kyie-blue">
          <span>
            Pre-selected target model:{" "}
            <strong className="font-mono text-kyie-red">{modelParam}</strong>
          </span>
          <span className="text-[11px] text-slate-500">Editable below</span>
        </div>
      )}

      {basketItems.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-950">
          <label className="inline-flex items-center gap-2 font-semibold cursor-pointer">
            <input
              type="checkbox"
              checked={includeBasket}
              onChange={(e) => setIncludeBasket(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-kyie-blue focus:ring-kyie-blue"
            />
            <span>
              Also include {basketItems.length}{" "}
              {basketItems.length === 1 ? "model" : "models"} from my Quote
              Basket
            </span>
          </label>
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex items-center gap-1 font-bold text-kyie-blue hover:underline"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Review Basket</span>
          </button>
        </div>
      )}

      {errorMsg && (
        <div className="mt-4 flex items-start gap-2 rounded-md border border-red-200 bg-red-50 p-3.5 text-xs text-red-800">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-kyie-red" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label
            htmlFor="rfq-name"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Your Name <span className="text-kyie-red">*</span>
          </label>
          <input
            id="rfq-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Thomas Weber"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          />
        </div>

        {/* Company */}
        <div>
          <label
            htmlFor="rfq-company"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Company Name <span className="text-kyie-red">*</span>
          </label>
          <input
            id="rfq-company"
            name="company"
            type="text"
            required
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. EuroDIY Hardware GmbH"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          />
        </div>

        {/* Email */}
        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-email"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Business Email <span className="text-kyie-red">*</span>
          </label>
          <input
            id="rfq-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="purchasing@yourcompany.eu"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          />
        </div>

        {/* Target Model */}
        <div>
          <label
            htmlFor="rfq-model"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Target Model
          </label>
          <input
            id="rfq-model"
            name="targetModel"
            type="text"
            list="kyie-model-options"
            value={form.targetModel}
            onChange={handleChange}
            placeholder="e.g. AG12582, WS22581, or Mixed"
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 font-mono text-sm text-slate-900 placeholder:font-sans placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          />
          <datalist id="kyie-model-options">
            {modelOptions.map((item) => (
              <option key={item.model} value={item.model}>
                {item.label}
              </option>
            ))}
          </datalist>
        </div>

        {/* Estimated Quantity */}
        <div>
          <label
            htmlFor="rfq-qty"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Estimated Quantity
          </label>
          <select
            id="rfq-qty"
            name="estimatedQuantity"
            value={form.estimatedQuantity}
            onChange={handleChange}
            className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          >
            {QUANTITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Target Market / Plug Standard */}
        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-market"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Target Market / Plug Standard
          </label>
          <select
            id="rfq-market"
            name="targetMarket"
            value={form.targetMarket}
            onChange={handleChange}
            className="mt-1.5 w-full max-w-full rounded-md border border-slate-300 bg-white px-2.5 py-2.5 text-[13px] sm:px-3.5 sm:text-sm text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          >
            {TARGET_MARKET_PLUG_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          {form.targetMarket === CUSTOM_PLUG_OPTION && (
            <div className="mt-2.5">
              <input
                id="rfq-custom-plug"
                name="customPlugSpec"
                type="text"
                aria-label="Custom target country, plug type and cord length"
                value={form.customPlugSpec}
                onChange={handleChange}
                placeholder="Please specify target country, plug type & cord length (e.g., 2m / 3m / 4m)"
                className="w-full rounded-md border border-kyie-blue/40 bg-kyie-blue-tint/25 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
              />
            </div>
          )}
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="rfq-message"
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            Message &amp; OEM Requirements
          </label>
          <textarea
            id="rfq-message"
            name="message"
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder="Specify private-label logo, Pantone housing color, color box or blow-mold case, CCA vs. 100% Copper motor preference, and target delivery window..."
            className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          Direct factory sales response within 12–24 business hours.
        </p>
        <button
          type="submit"
          disabled={isSending}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-kyie-red px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-kyie-red-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          <Send className="h-4 w-4" />
          <span>{isSending ? "Sending..." : "Send Quote Request"}</span>
        </button>
      </div>
    </form>
  );
}
