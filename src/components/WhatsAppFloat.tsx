"use client";

import React from "react";
import { getWhatsAppUrl } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact KYIE Sales on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg shadow-[#25D366]/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1EBE5D] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40 opacity-75" />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          aria-hidden="true"
          className="relative h-6 w-6"
        >
          <path d="M16.003 3C8.832 3 3 8.832 3 16.003c0 2.29.599 4.525 1.737 6.494L3 29l6.678-1.751a12.94 12.94 0 0 0 6.325 1.651h.005C23.175 28.9 29 23.068 29 15.9 29 12.427 27.648 9.163 25.193 6.708 22.738 4.253 19.476 3 16.003 3zm7.59 18.234c-.318.895-1.851 1.712-2.567 1.82-.656.098-1.509.139-2.435-.153-.56-.177-1.279-.414-2.2-.812-3.872-1.671-6.4-5.573-6.593-5.83-.193-.257-1.573-2.093-1.573-3.993 0-1.9.994-2.833 1.347-3.22.354-.386.772-.483 1.03-.483.257 0 .515.003.74.014.238.012.556-.09.87.665.321.772 1.093 2.671 1.189 2.864.097.193.161.418.032.675-.129.257-.193.418-.386.643-.193.225-.406.503-.579.675-.193.193-.394.403-.169.789.225.386 1.001 1.65 2.149 2.673 1.477 1.317 2.722 1.725 3.108 1.918.386.193.611.161.836-.097.225-.257.965-1.126 1.222-1.512.257-.386.515-.321.869-.193.354.129 2.253 1.062 2.639 1.255.386.193.643.29.74.45.097.161.097.933-.221 1.828z" />
        </svg>
      </span>
      <span className="hidden text-sm font-bold tracking-tight sm:inline">
        WhatsApp Sales
      </span>
    </a>
  );
}
