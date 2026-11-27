"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock, PackageCheck } from "lucide-react";
import { getAllModelOptions } from "@/data/products";

export function QuickInquiryBar() {
  const router = useRouter();
  const [selectedModel, setSelectedModel] = useState("AG12582");
  const [quantity, setQuantity] = useState("500–1,000 pcs");
  const models = getAllModelOptions();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedModel) params.set("model", selectedModel);
    if (quantity) params.set("qty", quantity);
    router.push(`/contact/?${params.toString()}`);
  };

  return (
    <section className="bg-kyie-blue text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded bg-kyie-red px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Direct Factory RFQ
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Need an FOB Ningbo Quotation or Container Plan?
            </h2>
            <p className="mt-2 text-sm text-blue-100 leading-relaxed">
              Select a model and target volume to receive formal pricing,
              20GP/40HQ loading figures, and OEM artwork templates within 12–24
              hours.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-blue-200">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-300" />
                12–24h Response
              </span>
              <span className="inline-flex items-center gap-1.5">
                <PackageCheck className="h-4 w-4 text-emerald-300" />
                MOQ 500 pcs / Model
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-lg bg-white p-5 text-slate-900 shadow-xl"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label
                  htmlFor="quick-model"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Target Model
                </label>
                <select
                  id="quick-model"
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                >
                  {models.map((item) => (
                    <option key={item.model} value={item.model}>
                      {item.label}
                    </option>
                  ))}
                  <option value="Full OEM Product Line">
                    Full OEM Product Line / Mixed Container
                  </option>
                </select>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor="quick-qty"
                  className="block text-xs font-bold uppercase tracking-wider text-slate-600"
                >
                  Estimated Volume
                </label>
                <select
                  id="quick-qty"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                >
                  <option value="500–1,000 pcs">500–1,000 pcs (MOQ)</option>
                  <option value="1,000–3,000 pcs">1,000–3,000 pcs</option>
                  <option value="1 × 20GP Container">1 × 20GP Container</option>
                  <option value="1 × 40HQ Container">1 × 40HQ Container</option>
                  <option value="Annual Supermarket Program">
                    Annual Retail Program
                  </option>
                </select>
              </div>

              <div className="flex items-end sm:col-span-3">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-kyie-red px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-kyie-red-dark"
                >
                  <span>Start RFQ</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
