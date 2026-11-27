# KYIE Professional Power Tools — B2B OEM/ODM Website

Built with **Next.js 15 (App Router)** + **TypeScript** + **Tailwind CSS**, configured for **100% static export (`output: "export"`)**.

## Quick Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Build static export into ./out/
npm run build
```

## Static Deployment

After running `npm run build`, the `out/` directory contains the complete static website ready to deploy on **Cloudflare Pages**, **Vercel**, **Netlify**, **GitHub Pages**, **AWS S3**, **Alibaba Cloud OSS**, or any **Nginx** server.

## Updating Contact Info or Product Data

- Company, contact email, WhatsApp number, and trade terms: `src/data/site.ts`
- Featured Top 5 models & Full OEM Catalog (25 models, each with its own detail page): `src/data/products.ts`
- Product images: drop `<MODEL>.jpg` (e.g. `P071.jpg`, `MX081.jpg`, `MX072.jpg`, `WS22502.jpg`) into `images/` and run `npm run dev` or `npm run build` — `scripts/sync-images.mjs` automatically syncs them into `public/images/` and replaces the industrial placeholder.
