"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { CheckCircle2, ShoppingBag, X } from "lucide-react";
import type { NonAllCategory, Product } from "@/data/products";

const STORAGE_KEY = "kyie_quote_basket_v1";

export interface QuoteBasketItem {
  itemKey?: string;
  model: string;
  variant?: string;
  name: string;
  shortName: string;
  image: string;
  category: NonAllCategory;
  powerHighlight: string;
  qty: number;
}

export function getBasketItemKey(model: string, variant?: string): string {
  const cleanVariant = variant?.trim();
  return cleanVariant ? `${model}::${cleanVariant}` : model;
}

interface QuoteContextValue {
  items: QuoteBasketItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    product: Product,
    defaultQty?: number,
    options?: { variant?: string; imageOverride?: string }
  ) => void;
  removeItem: (itemKey: string) => void;
  updateQty: (itemKey: string, qty: number) => void;
  clearBasket: () => void;
  isInBasket: (model: string, variant?: string) => boolean;
  totalModels: number;
  totalUnits: number;
}

const QuoteContext = createContext<QuoteContextValue | undefined>(undefined);

interface ToastState {
  model: string;
  variant?: string;
  qty: number;
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteBasketItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hydrate basket from localStorage once on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (entry): entry is QuoteBasketItem =>
              Boolean(entry) &&
              typeof entry.model === "string" &&
              typeof entry.name === "string" &&
              typeof entry.qty === "number" &&
              entry.qty > 0
          );
          setItems(valid);
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist changes to localStorage only after hydration completes
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items, hydrated]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback(
    (model: string, qty: number, variant?: string) => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      setToast({ model, variant, qty });
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 3400);
    },
    []
  );

  const openDrawer = useCallback(() => {
    setIsDrawerOpen(true);
    setToast(null);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsDrawerOpen(false);
  }, []);

  const addItem = useCallback(
    (
      product: Product,
      defaultQty = 500,
      options?: { variant?: string; imageOverride?: string }
    ) => {
      const safeQty = Math.max(1, Math.round(defaultQty));
      const cleanVariant = options?.variant?.trim() || undefined;
      const targetKey = getBasketItemKey(product.model, cleanVariant);
      const itemImage = options?.imageOverride || product.image;

      setItems((prev) => {
        const existing = prev.find(
          (i) => (i.itemKey || getBasketItemKey(i.model, i.variant)) === targetKey
        );
        if (existing) {
          return prev;
        }
        return [
          ...prev,
          {
            itemKey: targetKey,
            model: product.model,
            variant: cleanVariant,
            name: product.name,
            shortName: product.shortName,
            image: itemImage,
            category: product.category,
            powerHighlight: product.powerHighlight,
            qty: safeQty,
          },
        ];
      });
      showToast(product.model, safeQty, cleanVariant);
    },
    [showToast]
  );

  const removeItem = useCallback((targetKey: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          (item.itemKey || getBasketItemKey(item.model, item.variant)) !==
          targetKey
      )
    );
  }, []);

  const updateQty = useCallback((targetKey: string, qty: number) => {
    const safeQty = Number.isFinite(qty) && qty > 0 ? Math.round(qty) : 1;
    setItems((prev) =>
      prev.map((item) =>
        (item.itemKey || getBasketItemKey(item.model, item.variant)) ===
        targetKey
          ? { ...item, qty: safeQty }
          : item
      )
    );
  }, []);

  const clearBasket = useCallback(() => {
    setItems([]);
  }, []);

  const isInBasket = useCallback(
    (model: string, variant?: string) => {
      const targetKey = getBasketItemKey(model, variant);
      return items.some(
        (item) =>
          (item.itemKey || getBasketItemKey(item.model, item.variant)) ===
          targetKey
      );
    },
    [items]
  );

  const totalModels = items.length;
  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQty,
      clearBasket,
      isInBasket,
      totalModels,
      totalUnits,
    }),
    [
      items,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      removeItem,
      updateQty,
      clearBasket,
      isInBasket,
      totalModels,
      totalUnits,
    ]
  );

  return (
    <QuoteContext.Provider value={value}>
      {children}

      {/* Lightweight Non-Blocking Toast (Positioned bottom-left to avoid WhatsApp FAB) */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-kyie-blue/25 bg-kyie-blue-dark px-4 py-3 text-white shadow-xl"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
          <div className="min-w-0 flex-1 text-xs leading-snug">
            <p className="font-bold">
              Added Mod. {toast.model}
              {toast.variant ? ` — ${toast.variant}` : ""} ({toast.qty} pcs)
            </p>
            <p className="text-blue-200">
              Continue browsing or open basket to mix container models.
            </p>
          </div>
          <button
            type="button"
            onClick={openDrawer}
            className="inline-flex shrink-0 items-center gap-1 rounded bg-kyie-red px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-kyie-red-dark transition-colors"
          >
            <ShoppingBag className="h-3 w-3" />
            <span>Basket ({totalModels})</span>
          </button>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="shrink-0 text-blue-200 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </QuoteContext.Provider>
  );
}

export function useQuoteBasket(): QuoteContextValue {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error("useQuoteBasket must be used within a QuoteProvider");
  }
  return ctx;
}
