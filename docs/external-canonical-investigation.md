# External Canonical Investigation — 747live.bet / Marcus Theatre

**Date:** 2026-07-31  
**Inspected URL (Search Console):** `https://www.husniacademy.com/`  
**Reported Google-selected canonical:** `https://www.747live.bet/` (treated as an untrusted string only; never fetched)  
**Prior unrelated identity:** Marcus Theatre / Marcus Theater  

## Verdict

**NO COMPROMISE FOUND**

No evidence of unauthorized external canonicals, Googlebot-only metadata/redirects, hidden spam links, injected gambling content, obfuscated malicious scripts, or compromised CMS-driven metadata was found in this repository or in live HTML/headers returned by `husniacademy.com` / `www.husniacademy.com`.

This verdict does **not** mean Google’s association with `747live.bet` is resolved. Adding or correcting a self-canonical alone does not clear Search Console’s Google-selected canonical.

---

## Search Console evidence (provided; not re-fetched from Google)

| Field | Value |
|-------|--------|
| Inspected URL | `https://www.husniacademy.com/` |
| User-declared canonical | None (as reported by GSC at time of escalation) |
| Google-selected canonical | `https://www.747live.bet/` |
| Indexing | Duplicate without user-selected canonical / not indexed |
| Referring sitemap | None detected (per GSC) |

---

## STEP 1 — Repository search

Case-insensitive scans covered application source, `public/`, scripts, docs, tests, configs, and env examples.

| Term | Runtime app hits | Notes |
|------|------------------|-------|
| `747live` / `747live.bet` | **None** | Only denylist in tests / (after this work) brand-guard + this doc |
| `Marcus` / `Marcus Theatre` / `Marcus Theater` | **None** in app | Docs, brand-guard, tests discuss historically |
| `casino` / `gambling` / `betting` | **None** meaningful | Lockfile false positives only |
| `Googlebot` UA branching | **None** | `robots.googleBot` metadata only; middleware is auth/role |
| `meta refresh` / `http-equiv` | **None** | |
| `location.href` / `window.location` | Same-origin UX only | Login, cart checkout URLs, nav — not SEO redirects |
| `eval` / obfuscated redirect payloads | **None** malicious | `atob` used for JWT decode in client auth |

Also inspected: root/route layouts, metadata modules, JSON-LD, `middleware.ts`, `next.config.mjs`, robots/sitemap/manifest, package scripts. **No** `vercel.json`, `public/_headers`, `public/_redirects`, or service workers. **No** GTM/GA injectors in repo. Payment widget CDNs (Tamara/Tabby) are checkout UX, not homepage SEO shells.

---

## STEP 2 — Live response consistency (2026-07-31)

Probes used curl only against husniacademy hosts. **747live.bet was never requested.**

User agents: desktop Chrome, Googlebot desktop, Googlebot smartphone, curl default (plus prior mobile Safari in earlier probe). Bodies were **byte-identical** across UAs for `/` (SHA-256 prefix `701173d1142ce2aa…`, size `90490`).

### Homepage `https://www.husniacademy.com/`

| Signal | All UAs |
|--------|---------|
| Status | 200 |
| Redirects | 0 |
| Final URL | `https://www.husniacademy.com/` |
| `Link` header | None |
| `<title>` | منصة حسني \| Husni Academy — منصة تعليمية رائدة |
| Canonical (live deploy) | `https://husniacademy.com` (**apex**, not www) |
| meta robots | `index, follow` |
| og:site_name | منصة حسني |
| og:url | `https://husniacademy.com` |
| Keyword hits (`747live`, Marcus, casino, gambling, betting) | **0** |
| External script hosts | Relative `/_next/…` only in head probes |
| Meta-refresh / JS SEO redirects | None observed |

**Googlebot-only differences: none.**

### Other routes (same across UAs)

| URL | Result |
|-----|--------|
| `/demo` | **308** → `/` (homepage) |
| `/course/1fa32cd0-…` | **200**; live SSR lacked title/canonical/OG (local working tree has `generateMetadata` — **not deployed**) |
| `/robots.txt` | 200; sitemap points at apex `https://husniacademy.com/sitemap.xml` |
| `/sitemap.xml` | 3 apex locs (`/`, `/all-courses`, `/terms-and-conditions`) |

### Host redirects

| Start | Observed |
|-------|----------|
| `https://husniacademy.com/` | **307** → `https://www.husniacademy.com/` |
| `https://husniacademy.com/all-courses` | **307** → `https://www.husniacademy.com/all-courses` (path preserved) |
| `http://…` | Not validated from this network (ISP captive portal hijack) |

Redirect infrastructure was **not** rewritten in-app (working as HTTPS apex→www; status **307 Temporary** is suboptimal vs **301** and must be fixed in Vercel domain settings manually).

---

## STEP 3 — Canonical implementation (working tree)

Canonical production origin:

`https://www.husniacademy.com`

Code path:

1. [`lib/site-config.ts`](../lib/site-config.ts) — `CANONICAL_PRODUCTION_URL`, `absoluteUrl`, `absoluteUrlWithTrailingSlash`
2. [`lib/root-metadata.ts`](../lib/root-metadata.ts) — `metadataBase` = www
3. [`lib/homepage-metadata.ts`](../lib/homepage-metadata.ts) — absolute homepage canonical + matching `og:url`
4. [`lib/homepage-structured-data.ts`](../lib/homepage-structured-data.ts) — JSON-LD urls on www
5. [`app/page.tsx`](../app/page.tsx) exports `homepageMetadata`
6. Public builders in [`lib/page-metadata.ts`](../lib/page-metadata.ts); robots/sitemap via siteConfig

**Live production still emits apex canonicals** until this working tree is deployed. That host inconsistency (canonical apex + 307 to www) weakens user-declared canonical signals and is consistent with GSC historically reporting no usable user canonical—**not** with an in-HTML `747live` declaration.

---

## STEP 5 — External systems requiring manual review

These were **not** inspected inside Vercel/DNS/Google admin UIs and must **not** be claimed clean:

1. **Vercel domain redirects** — change apex→www from **307 Temporary** to **301 Permanent**
2. **Vercel environment variables / previous deployments** — confirm production serves www-locked metadata after deploy
3. **DNS / registrar / Cloudflare Workers** (if any) — hijack or edge rewrite rules
4. **Google Search Console** — spam reports, security issues, URL Inspection / request indexing after deploy; do not expect instant clearance of `747live.bet`
5. **Google Business Profile / third-party citations / backlinks**
6. **Tamara / Tabby CDN script payloads** — not homepage injectors; runtime content unverifiable from repo alone
7. **Production database / CMS** — N/A for frontend brand strings (no CMS); API JSON not an HTML shell

---

## Stop condition

Not triggered for in-application compromise. No broad cleanup or deletion of unfamiliar legitimate code was performed.

---

## Related docs

- [`docs/seo-audit.md`](./seo-audit.md) — Phase 1 forensic audit (Marcus)
- [`docs/seo-cleanup-report.md`](./seo-cleanup-report.md) — Phase 2 cleanup
