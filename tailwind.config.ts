import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        kyie: {
          blue: "#0B3D91",
          "blue-dark": "#072A66",
          "blue-light": "#1652B8",
          "blue-tint": "#F2F6FC",
          red: "#D9232E",
          "red-dark": "#B51B24",
          slate: "#1E293B",
          muted: "#475569",
          border: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "Consolas", "Monaco", "monospace"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(11, 61, 145, 0.06), 0 1px 2px -1px rgba(11, 61, 145, 0.04)",
        "card-hover":
          "0 12px 24px -6px rgba(11, 61, 145, 0.14), 0 4px 8px -4px rgba(11, 61, 145, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
