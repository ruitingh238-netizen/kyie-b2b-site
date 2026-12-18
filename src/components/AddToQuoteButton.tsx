"use client";

import React from "react";
import { Plus, Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useQuoteBasket } from "@/context/QuoteContext";

interface AddToQuoteButtonProps {
  product: Product;
  variant?: "card" | "detail";
  selectedVariant?: string;
  imageOverride?: string;
}

export function AddToQuoteButton({
  product,
  variant = "card",
  selectedVariant,
  imageOverride,
}: AddToQuoteButtonProps) {
  const { addItem, isInBasket, openDrawer } = useQuoteBasket();
  const added = isInBasket(product.model, selectedVariant);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (added) {
      openDrawer();
      return;
    }
    addItem(product, 500, { variant: selectedVariant, imageOverride });
  };

  if (variant === "detail") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 rounded-md px-5 py-3.5 text-sm font-bold shadow-sm transition-all sm:text-base ${
          added
            ? "border-2 border-emerald-600 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
            : "border-2 border-kyie-blue bg-kyie-blue text-white hover:bg-kyie-blue-dark"
        }`}
      >
        {added ? (
          <>
            <Check className="h-4 w-4 shrink-0 text-emerald-700" />
            <span>Added ✓</span>
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4 shrink-0" />
            <span>Add to Quote</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center gap-1 rounded px-3 py-1.5 text-xs font-bold transition-colors ${
        added
          ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
          : "bg-kyie-blue-tint text-kyie-blue hover:bg-kyie-red hover:text-white"
      }`}
    >
      {added ? (
        <>
          <Check className="h-3.5 w-3.5" />
          <span>Added ✓</span>
        </>
      ) : (
        <>
          <Plus className="h-3.5 w-3.5" />
          <span>Add to Quote</span>
        </>
      )}
    </button>
  );
}
