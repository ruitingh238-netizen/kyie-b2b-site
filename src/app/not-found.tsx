import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center">
      <span className="rounded bg-kyie-red px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-white">
        404 · Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-black text-slate-900">
        We Couldn&apos;t Find That Page
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        The power tool datasheet or page you requested may have moved. Browse
        our full OEM catalog or contact our export team directly.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/products/"
          className="inline-flex items-center gap-1.5 rounded-md bg-kyie-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-kyie-blue-dark"
        >
          <span>Browse Products</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
