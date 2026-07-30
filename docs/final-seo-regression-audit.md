# Final SEO Regression & Critical System Safety Audit

**Date:** 2026-07-31  
**Repository:** `hosny-2`  
**Branch:** `main` (uncommitted working tree)  
**Baseline SHA:** `d0bb8ee98b0905716b3e7615a6ab9211cd79079a` (`origin/main`)  
**Audit server:** local production build via `next start -p 3456` (stopped after checks)  
**Constraints honored:** no deploy, no commit, no push, no `git reset --hard` / `git clean -fd` / force push

---

## Final status

# SAFE TO PREVIEW

Not SAFE TO PRODUCTION. Preview only after human review of remaining risks below.

---

## Baseline

| Item | Value |
|------|-------|
| Production baseline SHA | `d0bb8ee` |
| Message | Enhance Course Suggestion Feature with Additional Fields and UI Improvements |
| Working tree at audit start | Dirty (SEO work uncommitted on `main`) |

---

## Step 1 — Diff classification

Commands run: `git status`, `git diff --stat`, `git diff`, `git diff --check` (no conflict markers).

### Modified tracked files

| File | Classification | Notes |
|------|----------------|-------|
| [`app/layout.tsx`](../app/layout.tsx) | A, B, F | Metadata → `rootMetadata`; `lang={siteConfig.language}`. **`dir="rtl"` was J — reverted.** |
| [`app/page.tsx`](../app/page.tsx) | A, B | Homepage metadata via `homepageMetadata` |
| [`app/(auth)/layout.tsx`](../app/(auth)/layout.tsx) | E | `noIndexRobots` (now `index:false, follow:false`; baseline was `follow:true`) |
| [`app/cart/layout.tsx`](../app/cart/layout.tsx) | E | Shared noindex helper |
| [`app/payment/layout.tsx`](../app/payment/layout.tsx) | E | Shared noindex helper |
| [`app/cart/page.tsx`](../app/cart/page.tsx) | A / F | Apple Pay `label` string only → `brand.nameEn` |
| [`app/payment/callback/page.tsx`](../app/payment/callback/page.tsx) | A / F | PDF brand line string only |
| [`app/robots.ts`](../app/robots.ts) | E, F | www sitemap; expanded disallow |
| [`app/sitemap.ts`](../app/sitemap.ts) | D, F | Delegates to `buildSitemapEntries` |
| [`components/StructuredData.tsx`](../components/StructuredData.tsx) | C, F | Server JSON-LD from `homepage-structured-data` |
| [`components/footer.tsx`](../components/footer.tsx) | G | Crawlable `href` for من نحن / FAQ |
| [`components/navbar.tsx`](../components/navbar.tsx) | G | `button` → `<a>`/`<Link>` with **same CSS classes** |
| [`components/hero-section.tsx`](../components/hero-section.tsx) | A | Visible text via `siteConfig.siteNameArabic` (same string) |
| [`app/course/[id]/page.tsx`](../app/course/[id]/page.tsx) | A, B | Server `generateMetadata` + `notFound()` wrapper |
| [`app/teacher-profile/[id]/page.tsx`](../app/teacher-profile/[id]/page.tsx) | A, B | Same pattern |
| [`server-actions/teacher.ts`](../server-actions/teacher.ts) | K→A support | Preserves HTTP `status` for 404 metadata/`notFound` |
| [`components/payment/TamaraWidget.tsx`](../components/payment/TamaraWidget.tsx) | J | Removed invalid eslint-disable (rule not installed) |
| [`components/partners-section.tsx`](../components/partners-section.tsx) | J | Deleted unused dummy partners (zero imports) |
| [`app/demo-links.tsx`](../app/demo-links.tsx) | J | Deleted unused demo nav (zero imports) |
| [`package.json`](../package.json) | H / F | Scripts + eslint deps; package name → `husni-academy` |
| [`package-lock.json`](../package-lock.json) | H tooling | Driven by eslint install |
| [`.gitignore`](../.gitignore) | J | Allow `.env.example` |
| [`TABBY_QA_RESPONSE.md`](../TABBY_QA_RESPONSE.md) | I | Brand name wording |

### Untracked files (inventory)

| File / area | Classification |
|-------------|----------------|
| `lib/site-config.ts`, `lib/brand.ts`, `lib/root-metadata.ts`, `lib/homepage-metadata.ts`, `lib/page-metadata.ts`, `lib/robots-metadata.ts` | A, B, F |
| `lib/homepage-structured-data.ts` | C, F |
| `lib/sitemap-entries.ts` | D, F |
| `app/*/layout.tsx` (admin, student, teacher, demo, all-courses, terms) | A, E |
| `app/manifest.ts` | A |
| `app/course/[id]/course-page-client.tsx`, `app/teacher-profile/[id]/teacher-profile-page-client.tsx` | A support (UI extract; rename-only vs baseline) |
| `tests/*.test.ts` (SEO suite), `scripts/*`, `.github/workflows/brand-guard.yml`, `.eslintrc.json` | H |
| `docs/seo-*.md`, `docs/sitelink-targets.md`, `docs/external-canonical-investigation.md`, `README.md`, `.env.example` | I |
| `docs/final-seo-regression-audit.md` | I (this report) |

---

## Step 2 — Accidental changes found and reverted

| Issue | Severity | Action |
|-------|----------|--------|
| `<html dir="rtl">` in root layout | **Critical visual** — would activate dormant `[dir="rtl"]` CSS in `globals.css` | **Reverted** — `<html lang={siteConfig.language}>` only |
| Root metadata icons → `/favi.png` | **Icon change** vs baseline `/13-02.png` | **Reverted** — icon/shortcut/apple all `siteConfig.logo` (`/13-02.png`) |
| TamaraWidget `eslint-disable @typescript-eslint/no-namespace` | Lint **Error** (rule not in project) | Left **removed** (required for clean `next lint`); documented as tooling J |

No broad checkout/restore used. Mixed SEO files kept minimum SEO lines.

---

## Step 3 — Forbidden-change gate (post-revert)

| Area | Result |
|------|--------|
| CSS / colors / typography / spacing / layout files | **No diffs** |
| Images / animations / breakpoints | **No diffs** |
| Middleware / auth session / cookies / auth actions | **Unchanged** (only auth layout robots metadata) |
| API endpoints / payloads | **Unchanged** (login still `POST /auth/login` via server actions) |
| Database / migrations / Prisma | **None** (no prisma dir; no SQL touched) |
| Payment logic | **Strings only** (Apple Pay label, PDF brand line) |
| Enrollment / video / roles | **Unchanged** |
| Lockfile | Changed for eslint tooling only |

**Allowed intentional non-visual behavior:** missing public course/teacher IDs now call `notFound()` (correct HTTP 404) instead of soft-200 client error UI.

---

## Step 4 — Build and automated tests

| Check | Result | Notes |
|-------|--------|-------|
| Formatter | **N/A** | No Prettier config/script in repo |
| `npm run lint` | **Pass** (exit 0) | Warnings only (mostly pre-existing `no-img-element` / hooks). Tamara rule error gone after removing bad disable |
| `npx tsc --noEmit` | **Fail (pre-existing)** | Errors in unrelated files (`TrueFalseQuestion`, `RecommendedCourses`, tooltip radix missing, etc.). **Not SEO regressions; not fixed** |
| `npm test` | **49/49 pass** | Includes SEO suite + existing `teacher-lesson-deletion` |
| `npm run check:brands` | **Pass** | 325 files, 10 rules |
| `npm run seo:validate-sitemap` | **Pass** | Warnings: live deploy still apex canonical; API fetch may fail offline |
| E2E suite | **None in repo** | Documented absent |
| `npm run build` | **Pass** | Sitemap logs dynamic/`no-store` fetch noise then falls back to static sitelinks; routes generated |

---

## Step 5 — Rendered HTML verification (production build)

Source: `curl` against `http://127.0.0.1:3456` (no JS).

| Route | Status | Identity | Canonical | Notes |
|-------|--------|----------|-----------|-------|
| `/` | 200 | منصة حسني / Husni Academy | **1×** `https://www.husniacademy.com` | Title/desc/og:site_name/og:url OK; JSON-LD valid; icons `/13-02.png`; **no** `dir=rtl` on `<html>` |
| `/all-courses` | 200 | OK | www `/all-courses` | |
| `/terms-and-conditions` | 200 | OK | www terms | |
| `/login` | 200 | OK | none (noindex) | `robots: noindex, nofollow` |
| `/course/{id}` | 200 | Course title \| منصة حسني | www course URL | Sample Math 204 / math111-upm |
| `/student|/teacher|/admin/dashboard` | → `/login` | Protected | noindex | Middleware 307 |
| `/robots.txt` | 200 | — | Sitemap www | Disallows private + login/signup/cart/payment |
| `/sitemap.xml` | 200 | — | www locs | Static sitelinks + published courses when API reachable |

**Forbidden strings in head / identity surfaces:** no `747live`, Marcus Theatre/Theater, localhost, vercel.app.  
**About / Contact dedicated routes:** do not exist (not invented).  
**Canonical not hydration-only:** present in initial SSR `<head>` (`<link rel="canonical" href="https://www.husniacademy.com"/>`). Browser `HTMLLinkElement.href` may normalize trailing slash when read via DOM; attribute in SSR HTML has no trailing slash (Next Metadata normalization). JSON-LD org/website URLs use trailing slash.

---

## Step 6 — User-agent comparison

Compared Chrome UA vs Googlebot / Googlebot smartphone against local production server for `/`, `/all-courses`, `/terms-and-conditions`, `/login`, `/course/math111-upm`.

| Result | Detail |
|--------|--------|
| Status / redirect / title / canonical / robots / og:url / JSON-LD URLs | **Identical** across UAs |
| Body SHA | **Identical** on stable refetch |
| Cloaking | **None observed** |

One transient SHA mismatch on first course fetch for smart Googlebot was **not reproducible** (race/noise); SEO signals matched.

---

## Step 7 — Functional smoke test

| Check | Result |
|-------|--------|
| Homepage loads | Pass |
| Public nav (crawlable links present) | Pass |
| Login page loads (email field) | Pass |
| Student/teacher/admin entry | Pass — unauthenticated **307 → `/login`** |
| Auth endpoints | Pass — still `/auth/login`, `/auth/login/request`, `/auth/login/verify` in `server-actions/auth.ts` (file not in SEO diff) |
| Course listing `/all-courses` | Pass |
| Course details | Pass |
| Protected routes remain protected | Pass |
| Backend API still JSON | Pass (`application/json` from API host) |
| Static assets (`/_next/static`, `/13-02.png`) | Pass 200 |
| Mobile nav (hamburger) / desktop nav | Pass |
| Production credentials | **Not used** |

No dedicated Playwright/Cypress suite; smoke used HTTP + browser CDP/snapshot.

---

## Step 8 — Visual comparison

Compared local production build vs live `https://www.husniacademy.com` (desktop) and local mobile viewport.

| Surface | Result |
|---------|--------|
| Homepage hero (brand, headline, orbit art, CTAs, colors) | **Visually consistent** with production |
| Login | Loads; form chrome unchanged (metadata/title only) |
| All-courses / course | Layout loads; expected loading states for client data |
| Student/teacher/admin entry | Login redirect page (same as protection) |
| Allowed diffs | Document title / head SEO; nav **element type** `button`→`a`/`Link` with **same classes** (live prod still buttons until this deploy) |
| Forbidden visual diffs | **`dir="rtl"` removed** before verdict; favicon restored to `/13-02.png` |

Screenshot artifacts (local session): `audit-local-home-desktop.png`, `audit-prod-home-desktop.png`, `audit-local-login-desktop.png`, `audit-local-home-mobile.png`.

---

## Remaining risks

1. **Live deploy lag:** Production HTML may still advertise apex `https://husniacademy.com` canonical until this tree is previewed/deployed.
2. **Homepage trailing slash:** Source intends `https://www.husniacademy.com/`; Next SSR emits without trailing slash on `<link rel="canonical">` / `og:url`, while JSON-LD uses with slash. Low severity host-correct inconsistency.
3. **Auth robots `follow`:** Shared `noIndexRobots` sets `follow: false` (baseline auth layout had `follow: true`). Intentional SEO tightening; confirm product OK.
4. **Public 404 hardening:** Missing course/teacher pages now 404 — correct for SEO, behavioral change vs soft-200.
5. **Navbar DOM:** Crawlable anchors replace buttons — intended (G); watch for any focus/scroll edge cases.
6. **`tsc --noEmit` pre-existing failures** remain in unrelated modules.
7. **Sitemap course enrichment** depends on API/`cookies` dynamic path; static sitelinks always emit.
8. **Large `package-lock.json`** from eslint — review in PR for unexpected dependency churn.

---

## External systems not inspected

- Vercel domain redirect policy (apex→www still reported **307** historically; permanent **301** still a platform action)
- Google Search Console preferred domain / indexing / site name
- Google Business Profile / third-party citations (“Marcus Theatre”)
- CDN/WAF Googlebot-specific edge behavior beyond app responses
- Payment provider dashboards (Moyasar/Tabby/Tamara) beyond frontend label strings
- Mobile native apps (if any) outside this Next.js repo
- Production secrets / authenticated student-teacher-admin dashboards (no credentials used)

---

## Changes reverted (summary)

1. Removed root `dir="rtl"`.
2. Restored root metadata icons to `/13-02.png`.
3. Kept TamaraWidget free of invalid `@typescript-eslint/no-namespace` disable (lint safety).

---

## Verdict rationale

After surgical reverts, the remaining diff is SEO metadata/canonical/structured data/sitemap/robots, crawlable internal links, dead unused cleanup, SEO tests/docs/tooling, and minimal 404/`status` support for public pages. Production build succeeds; SEO unit tests pass; SSR HTML shows Husni Academy + www canonicals without forbidden brands; UA parity holds; smoke and visual checks show no meaningful UI/system regressions beyond allowed SEO markup.

**SAFE TO PREVIEW** — not SAFE TO PRODUCTION.
