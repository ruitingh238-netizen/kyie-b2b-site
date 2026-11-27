"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import {
  FileDown,
  X,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import {
  CATALOG_PDF_URL,
  CATALOG_PDF_FILENAME,
  submitCatalogLead,
} from "@/lib/web3forms";

interface CatalogModalContextValue {
  isOpen: boolean;
  openCatalogModal: () => void;
  closeCatalogModal: () => void;
}

const CatalogModalContext = createContext<CatalogModalContextValue | undefined>(
  undefined
);

export function useCatalogModal(): CatalogModalContextValue {
  const ctx = useContext(CatalogModalContext);
  if (!ctx) {
    throw new Error("useCatalogModal must be used within CatalogModalProvider");
  }
  return ctx;
}

function triggerPdfDownload() {
  const anchor = document.createElement("a");
  anchor.href = CATALOG_PDF_URL;
  anchor.download = CATALOG_PDF_FILENAME;
  anchor.rel = "noopener noreferrer";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export function CatalogModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);

  const openCatalogModal = useCallback(() => {
    setErrorMsg(null);
    setIsOpen(true);
  }, []);

  const closeCatalogModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCatalogModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCatalogModal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending) return;

    setIsSending(true);
    setErrorMsg(null);

    const result = await submitCatalogLead({
      workEmail,
      company,
      botcheck,
    });

    setIsSending(false);

    if (result.ok) {
      setDownloaded(true);
      triggerPdfDownload();
    } else {
      setErrorMsg(
        result.message ||
          "Unable to verify your request right now. Please try again."
      );
    }
  };

  return (
    <CatalogModalContext.Provider
      value={{ isOpen, openCatalogModal, closeCatalogModal }}
    >
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-modal-title"
        >
          {/* Backdrop */}
          <div
            onClick={closeCatalogModal}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-[2px]"
          />

          {/* Modal Card */}
          <div className="relative z-10 w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl">
            {/* Top Deep Blue Industrial Header */}
            <div className="bg-kyie-blue-dark px-6 py-5 text-white">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded bg-kyie-red px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                    <BookOpen className="h-3 w-3" />
                    21-Page Complete PDF
                  </span>
                  <h2
                    id="catalog-modal-title"
                    className="mt-2 text-xl font-black tracking-tight"
                  >
                    Download KYIE E-Catalog
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={closeCatalogModal}
                  aria-label="Close catalog download modal"
                  className="rounded-md p-1.5 text-blue-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-blue-100">
                Get full technical specs, carton dimensions, N.W./G.W., and
                GS/CE/EMC model details in one ready-to-share PDF.
              </p>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {downloaded ? (
                <div className="space-y-4 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      Your Catalog Download Has Started
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Thank you,{" "}
                      <strong className="text-slate-900">{company}</strong>. If
                      your browser did not start the download automatically, use
                      the direct backup link below.
                    </p>
                  </div>

                  <a
                    href={CATALOG_PDF_URL}
                    download={CATALOG_PDF_FILENAME}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-kyie-blue px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-kyie-blue-dark"
                  >
                    <FileDown className="h-4 w-4" />
                    <span>Direct Download: KYIE-Power-Tools-Catalog.pdf</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setDownloaded(false);
                      closeCatalogModal();
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                  >
                    Done &amp; Continue Browsing
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Web3Forms Official Hidden Anti-Spam Field */}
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

                  <div>
                    <label
                      htmlFor="catalog-work-email"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Work Email <span className="text-kyie-red">*</span>
                    </label>
                    <input
                      id="catalog-work-email"
                      name="workEmail"
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="buyer@company.eu"
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="catalog-company"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Company Name <span className="text-kyie-red">*</span>
                    </label>
                    <input
                      id="catalog-company"
                      name="company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. EuroDIY Hardware GmbH"
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-kyie-blue focus:outline-none focus:ring-2 focus:ring-kyie-blue/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSending}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-kyie-red px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-kyie-red-dark disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <FileDown className="h-4 w-4" />
                    <span>
                      {isSending ? "Sending..." : "Download Catalog (PDF)"}
                    </span>
                  </button>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-kyie-blue" />
                      Instant access · 9.3 MB PDF
                    </span>
                    <a
                      href={CATALOG_PDF_URL}
                      download={CATALOG_PDF_FILENAME}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-kyie-blue hover:underline"
                    >
                      Direct PDF Link
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </CatalogModalContext.Provider>
  );
}

interface DownloadCatalogButtonProps {
  variant?: "header" | "mobile-drawer" | "banner";
  onTrigger?: () => void;
}

export function DownloadCatalogButton({
  variant = "header",
  onTrigger,
}: DownloadCatalogButtonProps) {
  const { openCatalogModal } = useCatalogModal();

  const handleClick = () => {
    if (onTrigger) onTrigger();
    openCatalogModal();
  };

  if (variant === "banner") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-kyie-blue px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-kyie-blue-dark hover:-translate-y-0.5 sm:text-base whitespace-nowrap"
      >
        <FileDown className="h-4 w-4 shrink-0" />
        <span>Download Catalog (PDF)</span>
      </button>
    );
  }

  if (variant === "mobile-drawer") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-kyie-blue bg-kyie-blue-tint px-4 py-2.5 text-sm font-bold text-kyie-blue hover:bg-kyie-blue hover:text-white transition-colors"
      >
        <FileDown className="h-4 w-4 shrink-0" />
        <span>Download Catalog (PDF)</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="inline-flex items-center gap-1.5 rounded-md border border-kyie-blue/25 bg-kyie-blue-tint px-3 py-2 text-xs font-bold text-kyie-blue transition-colors hover:border-kyie-blue hover:bg-kyie-blue hover:text-white whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-kyie-blue"
    >
      <FileDown className="h-3.5 w-3.5 shrink-0" />
      <span>Download Catalog (PDF)</span>
    </button>
  );
}
