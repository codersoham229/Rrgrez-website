# Rangrez Gifts — Indian Gifting & Lifestyle E-commerce Demo

Concept storefront project by **Smritora** built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Editing Demo Catalog Data

All product listings, INR pricing, categories, occasions, recipients, gift collections, and personalisation templates live in [`src/data/catalog.ts`](./src/data/catalog.ts). Local optimised images are stored in [`public/images/`](./public/images/).

## Local Development

```bash
npm install
npm run dev
```

Verify code quality and production output locally:

```bash
npm run lint
npm run typecheck
npm run build
```

## Deploying to Vercel

1. **Via Vercel Dashboard**: Import the `rangrez-gifts` repository (or set Root Directory to `rangrez-gifts` if nested in a monorepo). Framework Preset is auto-detected as **Next.js** via [`vercel.json`](./vercel.json).
2. **Via Vercel CLI**:
   ```bash
   npx vercel
   npx vercel --prod
   ```
3. Optional environment variable: `NEXT_PUBLIC_SITE_URL` (falls back automatically to `VERCEL_PROJECT_PRODUCTION_URL` for Open Graph metadata).
