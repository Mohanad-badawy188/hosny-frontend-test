# SEO Preview Deployment & Production Rollback Plan

**Date:** 2026-07-31  
**Prior audit:** [`docs/final-seo-regression-audit.md`](./final-seo-regression-audit.md) → **SAFE TO PREVIEW**  
**This document does not authorize production release or automatic deploy.**

---

## Status gates

| Gate | Status |
|------|--------|
| SAFE TO DEPLOY TO PREVIEW | **Yes** — after owner creates a branch/PR and enables preview noindex (manual) |
| SAFE TO MERGE / PRODUCTION | **No** — not granted by this plan |
| Auto-deploy / auto-commit / auto-push | **Forbidden** unless the repository owner explicitly instructs |

---

## Identifiers

| Item | Value |
|------|-------|
| **Production baseline commit SHA** | `d0bb8ee98b0905716b3e7615a6ab9211cd79079a` |
| **Baseline message** | Enhance Course Suggestion Feature with Additional Fields and UI Improvements |
| **Previous known-good deployment** | Whatever is currently live on `www.husniacademy.com` built from **`d0bb8ee`** / `origin/main` (confirm in Vercel deployment history before preview) |
| **Current SEO work location** | Uncommitted working tree on local `main` (not a dedicated remote SEO branch yet) |
| **Recommended SEO branch name** | `seo/www-canonical-preview` (create from `d0bb8ee`, apply only the A-list files below) |
| **Canonical production origin** | `https://www.husniacademy.com` (hardcoded in `lib/site-config.ts`) |

---

## STEP 1 — Preview changeset

### A. Low-risk SEO metadata (include in preview)

#### Core config & metadata libraries (new)

- `lib/site-config.ts`
- `lib/brand.ts`
- `lib/root-metadata.ts`
- `lib/homepage-metadata.ts`
- `lib/homepage-structured-data.ts`
- `lib/page-metadata.ts`
- `lib/robots-metadata.ts`
- `lib/sitemap-entries.ts`

#### App metadata / robots / sitemap / structured data

- `app/layout.tsx`
- `app/page.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `app/manifest.ts`
- `components/StructuredData.tsx`
- `app/(auth)/layout.tsx`
- `app/cart/layout.tsx`
- `app/payment/layout.tsx`
- `app/admin/layout.tsx`
- `app/student/layout.tsx`
- `app/teacher/layout.tsx`
- `app/demo/layout.tsx`
- `app/all-courses/layout.tsx`
- `app/terms-and-conditions/layout.tsx`

#### Public page metadata wrappers (server) + client extract (UI parity)

- `app/course/[id]/page.tsx`
- `app/course/[id]/course-page-client.tsx`
- `app/teacher-profile/[id]/page.tsx`
- `app/teacher-profile/[id]/teacher-profile-page-client.tsx`
- `server-actions/teacher.ts` (preserve HTTP `status` for `notFound` / metadata only)

#### Crawlable internal links (SEO G — same CSS classes)

- `components/navbar.tsx`
- `components/footer.tsx`

#### Brand string centralization (display strings only)

- `components/hero-section.tsx` (`siteConfig.siteNameArabic` — same visible text)
- `app/cart/page.tsx` (Apple Pay label → `brand.nameEn`)
- `app/payment/callback/page.tsx` (PDF brand line → `brand.nameEn`)

#### Dead unused cleanup (no runtime imports)

- Delete `components/partners-section.tsx`
- Delete `app/demo-links.tsx`

#### Tooling / SEO tests / docs (preview CI & verification)

- `package.json` (scripts: `test`, `check:brands`, `seo:validate-sitemap`; name; eslint deps)
- `package-lock.json`
- `.eslintrc.json`
- `.github/workflows/brand-guard.yml`
- `scripts/check-forbidden-brands.mjs`
- `scripts/validate-sitemap.ts`
- `tests/canonical-signal.test.ts`
- `tests/homepage-identity.test.ts`
- `tests/route-metadata.test.ts`
- `tests/site-config.test.ts`
- `tests/sitelink-targets.test.ts`
- `tests/sitemap-robots.test.ts`
- `.env.example` (documents `NEXT_PUBLIC_SITE_URL`; no secrets)
- `.gitignore` (`!.env.example`)
- `README.md` (SEO env docs)
- `TABBY_QA_RESPONSE.md` (brand wording)
- `docs/seo-audit.md`
- `docs/seo-cleanup-report.md`
- `docs/sitelink-targets.md`
- `docs/external-canonical-investigation.md`
- `docs/final-seo-regression-audit.md`
- `docs/seo-preview-production-rollback-plan.md` (this file)

#### Lint unblock (non-SEO, required for clean lint)

- `components/payment/TamaraWidget.tsx` (remove invalid eslint-disable for missing rule)

### B. Higher-risk infrastructure (must NOT be mixed in)

**None in this SEO changeset.**

| Surface | Status |
|---------|--------|
| Host redirects (apex→www 301) | **Not in repo** — Vercel domain console only |
| `middleware.ts` | **Unchanged** |
| `vercel.json` | **Does not exist / not added** |
| `next.config.mjs` | **Unchanged** |
| New env secrets | **None** — only optional `NEXT_PUBLIC_SITE_URL` must equal www |
| Database migrations | **None** |

Do **not** add middleware host redirects or preview→production redirects for this preview.

---

## STEP 2 — Preview rules (mandatory)

| Rule | How this package complies |
|------|---------------------------|
| Preview must be **noindex** | **Manual Vercel action required:** enable “Prevent Search Engine Indexing” / Deployment Protection for Preview, **or** set preview `X-Robots-Tag: noindex` in the Vercel project UI. App metadata for public pages remains `index,follow` for **production** correctness — do **not** bake preview host into canonicals. |
| Never appear in the **production** sitemap | Production sitemap is only what production serves. Do not promote preview until approved. Preview `/sitemap.xml` lists **www** URLs only (never `*.vercel.app`). |
| Never use preview domain as canonical | Canonicals / `metadataBase` / JSON-LD come from `CANONICAL_PRODUCTION_URL` = `https://www.husniacademy.com`. Setting `NEXT_PUBLIC_SITE_URL` to a preview URL **fails the build**. |
| Continue using www for canonicals | Confirmed in `lib/site-config.ts` |
| Do not redirect preview host → production in a way that blocks testing | Do **not** add such redirects. Leave preview reachable on its own host. |
| Do not expose production secrets | Use Vercel Preview env scoped separately; never commit `.env.local`. Prefer same **non-secret** public keys already used for staging if available; do not paste production-only secrets into chat or docs. |
| Do not change production data | Frontend-only deploy; no migrations; no admin scripts. |

---

## STEP 3 — Preview test checklist

Replace `PREVIEW_ORIGIN` with the Vercel preview URL (e.g. `https://hosny-2-….vercel.app`).  
Do **not** use production credentials in shared logs.

### Automated (run against the preview branch CI / local before push)

```bash
npm run lint
npm test
npm run check:brands
npm run seo:validate-sitemap
npm run build
```

Expect: lint exit 0 (warnings OK); 49 tests pass; brand guard pass; sitemap validate pass; build pass.  
Note: `tsc --noEmit` may still fail on **pre-existing** unrelated errors — do not block preview solely for those unless newly introduced by this branch.

### Manual — functional

| # | Check | Pass criteria |
|---|--------|----------------|
| 1 | Homepage | 200; brand منصة حسني / Husni Academy; layout matches production |
| 2 | Student login page `/login` | Form loads; submit still targets same auth flow (`/auth/login*`) |
| 3 | Teacher login | Same login entry (role after auth); page loads |
| 4 | Admin entry `/admin/dashboard` unauthenticated | Redirects to login (307/302 → `/login`) |
| 5 | Public course listing `/all-courses` | Loads; courses fetch from API |
| 6 | Course details `/course/{slug-or-id}` | Loads; metadata title contains course + منصة حسني |
| 7 | Protected course `/student/course/{id}` unauthenticated | Blocked / redirected to login |
| 8 | API calls | Browser network: API host returns JSON, not HTML; no preview HTML hijack of API |
| 9 | Auth callbacks | Payment/auth return paths still hit expected app routes (smoke without real charge if possible) |
| 10 | Assets | `/13-02.png`, `/_next/static/*` 200 |
| 11 | Mobile navigation | Hamburger opens; links work |
| 12 | Desktop navigation | الرئيسية / المواد / من نحن / الضمان الذهبي work; scroll anchors OK |

### Manual — SEO / crawlers

| # | Check | Pass criteria |
|---|--------|----------------|
| 13 | Preview response robots | Preview HTML or headers include **noindex** (via Vercel setting) |
| 14 | `PREVIEW_ORIGIN/robots.txt` | Serves app robots; sitemap line still points at **`https://www.husniacademy.com/sitemap.xml`** (not preview host) |
| 15 | `PREVIEW_ORIGIN/sitemap.xml` | 200; every `<loc>` is `https://www.husniacademy.com/…`; **zero** `vercel.app` / localhost locs |
| 16 | Canonical tags | Homepage + sitelinks: exactly one canonical; host `www.husniacademy.com` |
| 17 | Structured data | Homepage JSON-LD valid; org/website URLs on www; no 747live / Marcus |
| 18 | Googlebot comparison | Chrome UA vs Googlebot UA on preview: same status, title, canonical, robots, og:url, JSON-LD URLs |

### Forbidden on preview

- Canonical or og:url containing the preview hostname  
- Sitemap `<loc>` on preview hostname  
- Indexable preview without Vercel noindex protection  
- `NEXT_PUBLIC_SITE_URL` set to anything other than `https://www.husniacademy.com`

---

## STEP 4 — Deployment procedures

### Preview deployment procedure (owner-operated)

1. Confirm local tree matches regression audit (no `dir="rtl"` on root `<html>`; icons `/13-02.png`).
2. Create branch from baseline:  
   `git checkout -b seo/www-canonical-preview d0bb8ee`  
   then apply / commit **only** the A-list files (owner commits explicitly).
3. Ensure Vercel Preview env:  
   - `NEXT_PUBLIC_SITE_URL=https://www.husniacademy.com` **or unset**  
   - Never set to preview / localhost / apex / Render  
   - `NEXT_PUBLIC_API_URL` and payment public keys as already used for non-prod (no new secrets in git)
4. Enable **Prevent Search Engine Indexing** for Preview deployments in Vercel.
5. Push branch **only when repository owner explicitly instructs**.
6. Open Preview URL from Vercel; run Step 3 checklist.
7. Do **not** merge to `main` / production branch from this plan alone.

### Production deployment procedure (future — not authorized now)

1. Approvals: **repository owner** + product owner sign-off after successful preview checklist.
2. Confirm Vercel Production env: `NEXT_PUBLIC_SITE_URL=https://www.husniacademy.com` (or unset).
3. Merge SEO branch → production branch via normal PR review (separate decision).
4. Deploy production; run **Immediate post-deploy checks** below.
5. Optionally request indexing in Search Console **after** verifying live www canonicals.
6. Apex→www **301** remains a **Vercel Domains** console action (out of band).

### Immediate checks after any production deploy

- Homepage 200; title/canonical/og/JSON-LD on www  
- `/robots.txt` and `/sitemap.xml` 200  
- Login page + unauthenticated dashboard redirect  
- One public course page  
- One API XHR JSON success  
- No redirect loop  
- No hydration error spike in logs  
- Visual spot-check desktop + mobile homepage  

---

## Exact rollback procedure

### Rollback preview

1. Unpublish / disable the preview deployment in Vercel, **or** redeploy previous preview from `d0bb8ee`.
2. Close / abandon the SEO PR if needed.
3. Local: discard SEO branch or reset working tree **only** with owner-approved, non-destructive commands (never `git reset --hard` / `git clean -fd` unless owner explicitly orders).

### Rollback production (if SEO was merged and live)

1. In Vercel: **Redeploy** the last known-good production deployment for commit **`d0bb8ee`** (Instant Rollback / promote previous deployment).
2. Or: revert the SEO merge commit on the production branch with a new revert commit and redeploy (preferred over force-push).
3. Verify immediately: homepage, login, API, course, assets, robots, sitemap, canonical host.
4. Confirm no apex/www redirect loop was introduced by unrelated domain settings.

### Immediate rollback conditions (any one → roll back)

- Login failure  
- API failure  
- Course failure  
- Video failure  
- Dashboard failure  
- Redirect loop  
- Auth callback failure  
- Broken assets  
- Mobile layout change  
- Desktop layout change  
- Hydration errors  
- Increased server errors  
- Sitemap returning an error  
- Canonical pointing to the wrong host  
- External redirects (e.g. toward untrusted hosts)  
- Googlebot receiving different content than normal browsers  

---

## Who must approve production release

| Role | Responsibility |
|------|----------------|
| **Repository owner** | Final go / no-go for merge, push, and Vercel production promote |
| Product / business owner | Confirm brand/SEO outcome acceptable |
| Engineer who ran preview checklist | Sign off Step 3 results attached to PR |

This document alone is **not** production approval.

---

## STEP 5 — Production environment checklist (SEO)

### Environment variables relevant to SEO

| Variable | Required? | Expected value | Notes |
|----------|-----------|----------------|-------|
| `NEXT_PUBLIC_SITE_URL` | Recommended in production; optional if unset | Exactly `https://www.husniacademy.com` | If set to any other origin, **build throws** (no silent wrong fallback) |
| _(hardcoded)_ `CANONICAL_PRODUCTION_URL` in `lib/site-config.ts` | Always | `https://www.husniacademy.com` | Source of truth; not an env var |

### Other env vars used by the app (not SEO-specific; must remain available)

Do **not** print secret values. Confirm they exist in the target environment as already configured for the live app:

- `NEXT_PUBLIC_API_URL`
- `NEXT_PUBLIC_TABBY_PUBLIC_KEY` / `NEXT_PUBLIC_TABBY_MERCHANT_CODE` (if Tabby enabled)
- `NEXT_PUBLIC_TAMARA_PUBLIC_KEY` (if Tamara enabled)
- `NEXT_PUBLIC_BUNNY_STREAM_HOSTNAME` / `NEXT_PUBLIC_BUNNY_STREAM_LIBRARY_ID` (if video enabled)
- Server-only auth/payment secrets already used in production (unchanged by this SEO work)

### Confirm before preview and production

- [ ] Production canonical origin is exactly `https://www.husniacademy.com`
- [ ] No production/preview `NEXT_PUBLIC_SITE_URL` uses `localhost`, `*.vercel.app`, Render, non-www apex-only origin, or `747live.bet`
- [ ] Missing/wrong canonical configuration **fails clearly** (assert in `resolveProductionUrl` / `assertValidProductionUrl`) rather than falling back to `VERCEL_URL` / localhost
- [ ] Preview has search-engine indexing disabled at the platform level

---

## STEP 6 — Confirmations

| Confirmation | Result |
|--------------|--------|
| Database migration for this SEO task | **None** |
| API endpoint / payload behavior changed | **No** (auth still `/auth/login*`; teacher change only attaches `status` on errors) |
| Authentication / session / cookie logic changed | **No** (`middleware.ts` and `server-actions/auth.ts` not in SEO diff; only auth layout robots metadata) |
| Intentional visual redesign | **No** — no CSS/theme/spacing/image asset swaps; root `dir="rtl"` and favicon regressions were reverted. Nav uses same classes with `<a>`/`<Link>` instead of `<button>` for crawlability (DOM semantics only). |
| Infrastructure (middleware / host redirects / vercel.json) in preview package | **None** |

---

## Remaining risks

1. Preview indexing if Vercel “Prevent Search Engine Indexing” is forgotten.  
2. Live production still may show apex canonical until production deploy.  
3. Homepage SSR canonical may omit trailing slash while JSON-LD uses `/` (host still www).  
4. Auth/private layouts use `noindex,nofollow` (`follow: false` vs older `follow: true`).  
5. Real HTTP 404 for missing course/teacher pages (intentional SEO fix).  
6. Large `package-lock.json` from eslint — review in PR.  
7. Pre-existing `tsc` failures unrelated to SEO.  
8. Apex→www still may be **307** until manually changed to **301** in Vercel Domains.

---

## Manual environment actions (owner)

1. Create/push SEO branch only when ready (not done by this agent).  
2. Set/verify `NEXT_PUBLIC_SITE_URL=https://www.husniacademy.com` on Preview + Production (or leave unset).  
3. Enable Preview **noindex** in Vercel.  
4. Keep Preview env free of production-only secrets where possible.  
5. After successful preview: separate decision for production merge + optional Domains 301 + Search Console.

---

## Final output summary

**SAFE TO DEPLOY TO PREVIEW**

- Exact files: see **STEP 1A** (include all listed).  
- Infrastructure files: **STEP 1B = empty**.  
- Preview test checklist: **STEP 3**.  
- Rollback: redeploy **`d0bb8ee`** / disable preview; production Instant Rollback to known-good.  
- No auto deploy / commit / push performed by this preparation.
