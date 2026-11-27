import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Iconic KYIE industrial red square K emblem */}
      <div className="relative flex h-10 w-10 items-center justify-center rounded-md bg-kyie-red shadow-sm">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="h-7 w-7"
        >
          <path
            d="M8 7H14V16.2L22.5 7H29.5L19.8 17.5L30 29H22.6L14 19.1V29H8V7Z"
            fill="#FFFFFF"
          />
        </svg>
        <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-sm bg-kyie-blue ring-2 ring-white" />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`text-xl font-black tracking-tight ${
            isDark ? "text-white" : "text-kyie-blue"
          }`}
        >
          KYiE
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] ${
            isDark ? "text-blue-200" : "text-slate-500"
          }`}
        >
          Professional Power Tools
        </span>
      </div>
    </div>
  );
}
