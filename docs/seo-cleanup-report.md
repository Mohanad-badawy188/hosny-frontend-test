# SEO Cleanup Report — Phase 2

**Date:** 2026-07-31  
**Scope:** Repository `hosny-2` cleanup based on [`docs/seo-audit.md`](./seo-audit.md)  
**Constraint:** No visual redesign; no auth/payment/API/DB schema changes beyond preserving error `status` for public teacher profile 404 handling.

---

## Executive summary

“Marcus Theatre” / “Marcus Theater” were **not present** in application source, production HTML (per Phase 1 audit), or git history. This phase:

1. Centralized brand/SEO identity in [`lib/brand.ts`](../lib/brand.ts).
2. Aligned canonicals, OG, JSON-LD, sitemap, and robots to **`https://www.husniacademy.com`**.
3. Added missing public-page metadata and course/teacher `generateMetadata` + real `notFound()`.
4. Removed dormant incorrect identity leftovers (scaffold package name, dummy partners, demo nav, English “Hosny Learning Platform”).
5. Added a CI brand guard so forbidden branding cannot reappear unnoticed.

Wrong Google site-name associations (if any) still require **manual Search Console / Business Profile / citation** work outside this repo.

---

## Files changed

### Added

| File | Purpose |
|------|---------|
| `lib/brand.ts` | Central brand + canonical origin config |
| `app/all-courses/layout.tsx` | Title, description, canonical for catalog |
| `app/terms-and-conditions/layout.tsx` | Title, description, canonical for terms |
| `app/course/[id]/course-page-client.tsx` | Existing course UI (client), moved from `page.tsx` |
| `app/teacher-profile/[id]/teacher-profile-page-client.tsx` | Existing teacher UI (client), moved from `page.tsx` |
| `scripts/check-forbidden-brands.mjs` | Forbidden-brand scanner |
| `.github/workflows/brand-guard.yml` | CI workflow running the scanner |
| `.eslintrc.json` | Enable non-interactive `next lint` (was missing) |
| `docs/seo-cleanup-report.md` | This report |

### Modified

| File | Change |
|------|--------|
| `app/layout.tsx` | Default title + `title.template`; `metadataBase` → www; `dir="rtl"` |
| `app/page.tsx` | Homepage metadata via `brand` |
| `components/StructuredData.tsx` | www URLs; removed awkward `"منصة حسني Academy"` alternateName |
| `app/sitemap.ts` | www base URL (same 3 URLs) |
| `app/robots.ts` | www sitemap; disallow `/login`, `/signup`, `/cart`, `/payment` |
| `app/course/[id]/page.tsx` | Server `generateMetadata` + `notFound()` wrapper |
| `app/teacher-profile/[id]/page.tsx` | Same pattern |
| `server-actions/teacher.ts` | Preserve HTTP `status` on `getTeacherProfile` errors |
| `package.json` / `package-lock.json` | Rename `my-v0-project` → `husni-academy`; add `check:brands`; add eslint deps for `next lint` |
| `app/cart/page.tsx` | Apple Pay label → `brand.nameEn` |
| `app/payment/callback/page.tsx` | PDF brand line → `brand.nameEn` |
| `TABBY_QA_RESPONSE.md` | Product name → Husni Academy |
| `components/payment/TamaraWidget.tsx` | Remove broken eslint-disable for missing rule (lint unblock) |

### Removed

| File | Reason |
|------|--------|
| `components/partners-section.tsx` | Unused; dummy brands (Kanba, Ideaa, Treva, Kyan, Liua) |
| `app/demo-links.tsx` | Unused demo navigation leftover |

---

## Data changed

| Surface | Result |
|---------|--------|
| CMS | **N/A** — this frontend has no CMS |
| Database / seeds | **N/A** — no brand records in this repo; no migration required |
| Environment variables | **No new required vars** for branding (identity is in `lib/brand.ts`). Existing `NEXT_PUBLIC_API_URL` unchanged |
| API responses | No backend brand payload changes; only frontend error `status` preservation for teacher profile 404s |
| Generated build output (`.next`) | **Not edited** as a permanent fix |

---

## Suspicious items found

| Item | Finding |
|------|---------|
| Marcus Theatre / Theater in source | **Absent** (outside allowlisted audit/report/guard script) |
| Base64 / obfuscated brand strings in `app/`, `components/`, `lib/` | **None found** |
| Unicode-escaped brand fragments | **None found** |
| UA cloaking / SEO-only alternate HTML | **None** — middleware remains auth/role only; no Googlebot branching |
| Injected remote spam scripts | **None** (Phase 1 + this re-scan) |
| Canonical host conflict | **Confirmed and fixed in code** (was non-www tags vs www live host) |
| Soft-200 for missing course/teacher IDs | **Confirmed and fixed** via `notFound()` |
| Awkward JSON-LD `alternateName` | **Removed** |
| Scaffold / dummy / English brand drift | **Removed or corrected** (see Items removed) |

---

## Items removed

- Package identity `my-v0-project`
- Dummy partner brands component (Kanba, Ideaa, Treva, Kyan, Liua)
- Unused `app/demo-links.tsx`
- JSON-LD alternateName `"منصة حسني Academy"`
- English string `"Hosny Learning Platform"` (cart Apple Pay, payment PDF, Tabby QA doc)

---

## Manual production / external actions still required

These cannot be completed from application source alone:

1. **Vercel domains** — Change apex → www redirect from **307 Temporary** to permanent **301**, matching `brand.canonicalOrigin` (`https://www.husniacademy.com`).
2. **Google Search Console** — Confirm preferred domain / site name is **منصة حسني / Husni Academy**; URL Inspection + request indexing for `/`, `/all-courses`, `/terms-and-conditions`.
3. **Google Business Profile** — Verify listing name and website point to Husni Academy / husniacademy.com — not Marcus.
4. **Third-party citations / backlinks** — Search for pages labeling this domain “Marcus Theatre” and request corrections.
5. **Privacy policy page** — Footer still uses `href="#"`; `/privacy` remains 404 (Phase 2b content page, deferred by audit).
6. **Dead social links** — Footer Facebook/X/Telegram/TikTok placeholders remain `#` where applicable.
7. **OG image asset** — `/13-02.png` is still declared as 1200×630; consider a correctly sized asset later.

---

## Security concerns needing immediate attention

**None identified** in this cleanup.

- No malware, cloaking, or injected competitor branding in repo.
- No secrets were added or committed as part of this work.
- Brand guard CI does not require secrets.

If Search Console or server logs later show unexpected injected HTML on production only, treat that as a **hosting/compromise** investigation (outside this frontend source), not a template identity issue.

---

## Verification

Commands run after cleanup:

```bash
npm run check:brands   # pass
npm run lint           # pass (warnings only; pre-existing)
npx tsc --noEmit       # pre-existing errors in unrelated files only;
                       # zero errors in SEO-touched files
npm test               # pass (3/3)
npm run build          # pass
```

### Results detail

| Check | Result |
|-------|--------|
| `check:brands` | Pass — 307 files, 9 rules |
| `lint` | Pass — ESLint newly enabled via `.eslintrc.json` + `eslint` / `eslint-config-next`; pre-existing warnings retained as warnings |
| `tsc --noEmit` | Pre-existing project debt (e.g. `TrueFalseQuestion.tsx`, missing `@radix-ui/react-tooltip`, etc.). **No errors** in files changed for this SEO cleanup. `next.config.mjs` already sets `typescript.ignoreBuildErrors` |
| `npm test` | Pass — `tests/teacher-lesson-deletion.test.ts` (3 tests) |
| `npm run build` | Pass — production build succeeded; `/course/[id]` and `/teacher-profile/[id]` remain dynamic (`ƒ`) |

### Brand guard rules (minimum)

Fails CI if any of the following reappear outside allowlisted docs/script:

- Marcus Theatre
- Marcus Theater
- my-v0-project
- Hosny Learning Platform
- Kanba / Ideaa / Treva / Kyan / Liua (dummy partner brands)

Allowlisted intentional mentions: `docs/seo-audit.md`, `docs/seo-cleanup-report.md`, `scripts/check-forbidden-brands.mjs`.

---

## Cloaking check

No user-agent–conditional content was introduced. Visitors and Googlebot continue to receive the same Next.js-rendered HTML for public routes (auth middleware unchanged).
