# Husni Academy (منصة حسني)

Next.js frontend for [Husni Academy](https://www.husniacademy.com) — an Arabic educational platform.

## Getting started

```bash
npm install
cp .env.example .env.local
# Fill in NEXT_PUBLIC_API_URL and other keys as needed
npm run dev
```

## Environment variables

See [`.env.example`](.env.example) for the full list.

### SEO / site URL (important)

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Must be exactly `https://www.husniacademy.com`. If set to any other value (localhost, `*.vercel.app`, Render, staging), the app throws and the production build fails. |

Canonical SEO identity lives in [`lib/site-config.ts`](lib/site-config.ts). Metadata, sitemap, robots, Open Graph, and JSON-LD all read from that module. Do not hardcode brand strings in page metadata.

### Other variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXT_PUBLIC_TABBY_PUBLIC_KEY` / `NEXT_PUBLIC_TABBY_MERCHANT_CODE` | Tabby checkout |
| `NEXT_PUBLIC_TAMARA_PUBLIC_KEY` | Tamara checkout |
| `NEXT_PUBLIC_BUNNY_STREAM_HOSTNAME` / `NEXT_PUBLIC_BUNNY_STREAM_LIBRARY_ID` | Bunny Stream video |

## Scripts

```bash
npm run dev          # local development
npm run build        # production build (validates site SEO config)
npm test             # unit tests (includes site-config)
npm run check:brands # forbidden-brand string guard
```

## Brand / SEO config

Import from `@/lib/site-config` (or the compatibility facade `@/lib/brand`):

- `siteConfig.siteName` / `siteNameArabic` / `shortName`
- `siteConfig.productionUrl` / `canonicalHost`
- `siteConfig.defaultTitle` / `titleTemplate` / `defaultDescription`
- `absoluteUrl(path)` for canonical absolute URLs
