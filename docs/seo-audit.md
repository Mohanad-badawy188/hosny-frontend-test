# Forensic SEO Audit — Phase 1

**Date:** 2026-07-30  
**Scope:** Repository `hosny-2` + production `husniacademy.com` / `www.husniacademy.com`  
**Constraint:** Audit only. No visual design, layout, business logic, auth, API, database, or feature changes were made.

---

## Executive summary

**“Marcus Theatre” does not appear anywhere in this repository, production HTML (desktop / mobile / Googlebot), git history (`git log -S`), or available Wayback Machine snapshots of this domain.**

Live homepage brand signals correctly identify **منصة حسني / Husni Academy** (`https://husniacademy.com` / `https://www.husniacademy.com`).

### Confirmed / likely root causes (ranked)

| Rank | Cause | Confidence | Evidence |
|------|--------|------------|----------|
| 1 | **External Google association / stale indexing** (Knowledge Graph, Google Business Profile, Search Console site name, third-party citations, or SERP personalization) | High | Zero “Marcus” in code or live HTML; Marcus Theatres is an unrelated US cinema brand (`marcustheatres.com`) |
| 2 | **Long period of weak brand signals** | High | Homepage was `"use client"` with no Metadata API until commit `1d2bf50` (2026-05-31). Many public routes still ship **no `<title>`** |
| 3 | **Canonical host conflict (www vs non-www)** | High | Vercel serves **www** (apex → www via **307 Temporary**); code/sitemap/canonicals prefer **non-www** |
| 4 | **CSR-heavy public pages + thin sitemap** | High | Course/profile/catalog lack server metadata; sitemap has only 3 URLs — hurts sitelinks eligibility |
| 5 | **Site compromise / cloaking** | **Ruled out** | Identical HTML across user agents; auth-only middleware; clean dependency set |

**Verdict on “Marcus Theatre”:** Not caused by current site metadata, CMS content, or injected malware in this codebase. Treat as a **Google-side / external association** problem, amplified by historically missing titles and ongoing host/canonical inconsistency.

---

## 1. Technical architecture

| Item | Finding |
|------|---------|
| Framework | **Next.js 14.2.33** (package declares `^14.2.5`), **React 18.3** |
| Package name | `my-v0-project` (v0 scaffold leftover) |
| Router | **App Router only** (`app/`). No `pages/` directory |
| Rendering | **Hybrid, CSR-heavy**: RSC shells for layout/home metadata; most public pages are `"use client"` and fetch via `useEffect` |
| Static generation | No `generateStaticParams`, no `generateMetadata`, no `export const dynamic` / `revalidate` |
| Hosting (frontend) | **Vercel** (`Server: Vercel`, DNS `ns1/ns2.vercel-dns.com`, `.gitignore` includes `.vercel`) |
| Backend API | **Render**: `NEXT_PUBLIC_API_URL=https://hosny-qszt.onrender.com` |
| In-repo deploy config | None (`vercel.json`, Dockerfile, Netlify, GitHub Actions workflows not present) |
| Production domains | `husniacademy.com`, `www.husniacademy.com` |
| Alternate hosts | API only on `*.onrender.com`. Agency credit: `gadaou.ai` |
| DNS extras | `google-site-verification=…`, Zoho SPF + verification TXT |
| Domain WHOIS | Registered **2025-07-13** (Namecheap); expiry 2028-07-13. Privacy redacted |
| Metadata source | **Hardcoded** Next.js `Metadata` API + JSON-LD component. **No CMS**. Domain strings are literals (not env-driven) |

### Metadata locations

| File | Role |
|------|------|
| [`app/layout.tsx`](../app/layout.tsx) | `metadataBase`, authors/creator/publisher, robots, icons. **No default `title` / `description`** |
| [`app/page.tsx`](../app/page.tsx) | Homepage title, description, canonical, Open Graph, Twitter |
| [`components/StructuredData.tsx`](../components/StructuredData.tsx) | JSON-LD `EducationalOrganization` + `WebSite` (homepage only) |
| [`app/(auth)/layout.tsx`](../app/(auth)/layout.tsx) | `noindex` for login/signup |
| [`app/cart/layout.tsx`](../app/cart/layout.tsx) | `noindex` |
| [`app/payment/layout.tsx`](../app/payment/layout.tsx) | `noindex` |
| [`app/robots.ts`](../app/robots.ts) | Dynamic `/robots.txt` |
| [`app/sitemap.ts`](../app/sitemap.ts) | Dynamic `/sitemap.xml` (3 URLs) |

---

## 2. Branding inventory (repository search)

Searched case-insensitively across source, public, configs, docs, env examples, middleware, redirects.

### Critical / real findings

| Finding | Location | SEO impact |
|---------|----------|------------|
| **No “Marcus Theatre” / Marcus / Theatre / Theater** | Entire repo + production HTML + git history | Issue is **not** in current code |
| Template package name `my-v0-project` | `package.json`, `package-lock.json` | Not user-facing; scaffold leftover |
| Dummy partner brands (Kanba, Ideaa, Treva, Kyan, Liua) | `components/partners-section.tsx` | **Not mounted** on current homepage; dormant risk |
| English brand drift: “Hosny Learning Platform” | `app/cart/page.tsx` (Apple Pay label), `app/payment/callback/page.tsx` (PDF), `TABBY_QA_RESPONSE.md` | Off-Google surfaces; brand inconsistency vs “Husni Academy” |
| Awkward JSON-LD `alternateName`: `"منصة حسني Academy"` | `components/StructuredData.tsx` | Weak / confusing alternate name |
| Missing root `title` / `title.template` | `app/layout.tsx` | `/all-courses`, `/terms-and-conditions`, `/course/*`, `/teacher-profile/*` emit **empty/missing titles** |
| v0 placeholders | `public/placeholder.svg`, `placeholder.jpg`, `placeholder-user.jpg`, `placeholder-logo.*` | Fallback imagery, not competitor branding |
| Demo route leftovers | `next.config.mjs` `/demo` → `/`; `app/demo/page.tsx`; `app/robots.ts` disallow `/demo`; `app/demo-links.tsx` (not a route) | Low risk (redirected / blocked) |
| Typo asset `hsony-bgg.jpg` | Auth forms | Hygiene only |
| Privacy policy href `#` | `components/footer.tsx` | Broken sitelink / trust signal; `/privacy` and `/privacy-policy` return **404** |
| Social placeholders `href="#"` | Footer Facebook / X | Dead links |

### Healthy branding (not problems)

- Homepage title/description/OG/Twitter: منصة حسني \| Husni Academy  
- `og:site_name`: منصة حسني  
- JSON-LD org/website names and `husniacademy.com` URLs  
- Footer / FAQ / Instagram: `info@husniacademy.com`, `@husniacademy`  
- `public/content/faq.json`: “ما هي منصة حسني؟”  
- Gadaou.AI as `generator` / footer credit: agency attribution, intentional

### False positives

- “Next.js” in comments/docs  
- Lucide `Home` icon / `export default function Home()`  
- Form `placeholder=` attributes  
- `localhost` API fallbacks in server-actions  
- Admin mock student data (behind auth)  
- Internal docs spelling “Hosny platform”

### Git history note

- `git log -S 'Marcus'|'Theatre'|'Theater'`: **no commits**  
- Branded Metadata API introduced in `1d2bf50` — *Implement Redirects and Update Metadata for Improved SEO* (2026-05-31)  
- Before that, homepage was client-only without server `<title>`

---

## 3. Production HTML audit (curl)

Audit date: 2026-07-30. Followed redirects. Compared desktop, mobile, and Googlebot.

### 3.1 User-agent comparison (homepage)

| UA | Final URL | Status | HTML identity |
|----|-----------|--------|---------------|
| Desktop Chrome | `https://www.husniacademy.com/` | 200 | Identical (after stripping `?dpl=` deploy query) |
| iPhone Safari | same | 200 | Identical |
| Googlebot | same | 200 | Identical |
| Googlebot smartphone | same | 200 | Identical |

**No user-agent cloaking.** Titles, links, redirects, and metadata do not differ by visitor type.

### 3.2 Homepage SEO fields

| Field | Value |
|-------|--------|
| HTTP status | 200 (after apex→www) |
| Final URL | `https://www.husniacademy.com/` |
| `<title>` | منصة حسني \| Husni Academy — منصة تعليمية رائدة |
| Meta description | منصة حسني (Husni Academy) — منصة تعليمية رائدة في السعودية… |
| Canonical | `https://husniacademy.com` (**non-www — conflicts with served host**) |
| Robots | `index, follow` |
| `og:title` | Same as title |
| `og:description` | Same as description |
| `og:site_name` | منصة حسني |
| `og:url` | `https://husniacademy.com` |
| Twitter | `summary_large_image` + matching title/description/image |
| H1 | منصة حسني / بوابتك للتفوق الجامعي (**present in initial server HTML**) |
| Visible brand | منصة حسني throughout |
| JSON-LD | Present in initial HTML (`EducationalOrganization` + `WebSite`) |
| Favicon / icons | `/13-02.png` |
| Logo | Brand imagery in page; OG image also `/13-02.png` (declared 1200×630; asset aspect differs) |
| Language | `lang="ar"` |
| Direction | **`dir` missing** on `<html>` (older Wayback snapshot had `dir="rtl"`) |
| hreflang | **None** (site is Arabic-primary; no multilingual alternates) |
| Metadata in initial HTML? | **Yes** for homepage title/OG/JSON-LD/H1 |
| “Marcus” hits | **0** |

### 3.3 Important routes matrix (Googlebot)

| Route | Status | Final URL | `<title>` | Description | Canonical | Robots | Notes |
|-------|--------|-----------|-----------|-------------|-----------|--------|-------|
| `/` | 200 | www home | Branded | Present | non-www home | index,follow | Best page |
| `/all-courses` | 200 | same | **MISSING** | **MISSING** | **MISSING** | index,follow | In sitemap; CSR |
| `/terms-and-conditions` | 200 | same | **MISSING** | **MISSING** | **MISSING** | index,follow | H1 present; in sitemap |
| `/course/1`, `/course/test` | 200 | same | **MISSING** | **MISSING** | **MISSING** | index,follow | Soft shell (“جاري تحميل الدورة…”); brand in chrome/footer only |
| `/teacher-profile/test` | 200 | same | **MISSING** | **MISSING** | **MISSING** | index,follow | Soft-200 loading shell |
| `/login`, `/signup` | 200 | same | MISSING | MISSING | MISSING | **noindex, follow** | Auth layout OK |
| `/cart` | 200 | same | MISSING | MISSING | MISSING | **noindex** | |
| `/payment/callback` | 200 | same | MISSING | MISSING | MISSING | **noindex** | |
| `/payment` | 404 | same | Next default | — | — | noindex | No index page |
| `/admin`, `/admin/dashboard`, `/student/dashboard`, `/teacher/dashboard` | 200 | **→ `/login`** | — | — | — | noindex | Middleware redirect |
| `/demo` | 200 | **→ `/`** | Home title | — | — | — | Permanent redirect in `next.config.mjs` |
| `/nonexistent-page-xyz-404` | **404** | same | `404: This page could not be found.` | — | — | noindex | Correct |
| `/privacy`, `/privacy-policy` | **404** | — | — | — | — | — | Footer privacy is `#` |
| `/?utm_source=test` | 200 | keeps query | Home title | Present | non-www `/` | index,follow | Canonical strips to home (good) |

---

## 4. Crawl configuration and host consistency

### 4.1 robots.txt (live)

```
User-Agent: *
Allow: /
Disallow: /admin/
Disallow: /teacher/
Disallow: /student/
Disallow: /demo

Sitemap: https://husniacademy.com/sitemap.xml
```

Gaps:

- `/login`, `/signup`, `/cart`, `/payment` not disallowed (mitigated by meta `noindex`)
- Sitemap URL is **non-www** while primary serve host is **www**
- `/teacher-profile` is public and **not** under `/teacher/` disallow (correct for public profiles, but they lack metadata)

### 4.2 sitemap.xml (live)

Only three locs, all **non-www**:

1. `https://husniacademy.com`  
2. `https://husniacademy.com/all-courses`  
3. `https://husniacademy.com/terms-and-conditions`  

Missing: real course URLs, teacher profiles, any future about/FAQ/privacy pages.  
Course URLs should **not** be bulk-added until they return proper titles and real 404s for missing IDs (avoid soft-404 pollution).

### 4.3 Host / protocol / slash consistency

```text
https://husniacademy.com  --307 Temporary-->  https://www.husniacademy.com/
https://www.husniacademy.com/                 200
Canonical / sitemap / robots Sitemap:         https://husniacademy.com  (non-www)
/all-courses/  --308-->  /all-courses         (OK)
```

| Issue | Severity | Detail |
|-------|----------|--------|
| www vs non-www split | **High** | Users + Vercel prefer www; SEO tags prefer apex |
| 307 instead of 301 | **High** | Temporary redirect weakens canonical host signals |
| HTTP | Network-dependent | From some networks, plain HTTP hit ISP captive portal (TE Data). Not a site bug; use HTTPS for audits |
| Duplicate query URLs | Low | UTM home still 200; canonical points to clean home |
| Staging / preview | Not in sitemap | No staging hosts found in SEO config |
| Soft-200 for bad IDs | **Medium** | `/course/test`, `/teacher-profile/test` return 200 with loading UI |

### 4.4 Domain history

- WHOIS creation **2025-07-13**  
- Wayback CDX includes **2024-04 / 2024-08 / 2024-12** captures of Arabic academy content (`application-name`: أكاديمية حسني التعليمية)  
- No Wayback evidence of “Marcus Theatre” on this domain  
- Implies prior registration / content history; reinforces that Google may hold **stale external associations**, but archives checked do not show Marcus content

---

## 5. Compromise / abuse audit

| Check | Result |
|-------|--------|
| Hidden / off-screen spam links | Not found on homepage |
| Keyword stuffing | Not found |
| Injected third-party scripts | Only Next `/_next/static` chunks + JSON-LD |
| Obfuscated JS beyond Next bundles | Not observed |
| Suspicious redirects | Apex→www 307 (hosting config); `/demo`→`/` intentional; auth middleware redirects |
| UA cloaking | **None** (byte-identical HTML) |
| Unknown middleware | Auth/role only ([`middleware.ts`](../middleware.ts)) |
| Suspicious dependencies | None among 48 deps (Radix, Moyasar-related flows, Tabby/Tamara UI, etc.) |
| Unexpected public routes | Standard app tree; no spam generators |
| CMS foreign content | No CMS; FAQ JSON is on-brand |
| Dynamically generated spam pages | Not found |

**Verdict: Not a compromise injecting “Marcus Theatre.”**

---

## 6. Indexable routes

### Effectively indexable (or at risk of indexing)

| Route | Should be indexed? | Current readiness |
|-------|--------------------|-------------------|
| `/` | Yes | Strong metadata + JSON-LD |
| `/all-courses` | Yes | **Weak** — no title/description/canonical |
| `/terms-and-conditions` | Yes | **Weak** — no title/description/canonical |
| `/course/[id]` | Yes (valid courses only) | **Poor** — CSR shell, no `generateMetadata`, soft-200 |
| `/teacher-profile/[id]` | Optional | **Poor** — same issues |

### Should remain non-indexable

| Route | Mechanism |
|-------|-----------|
| `/login`, `/signup` | `noindex` layout |
| `/cart` | `noindex` layout |
| `/payment/*` | `noindex` layout |
| `/admin/*`, `/teacher/*` (except public profile), `/student/*` | robots disallow + auth redirect |
| `/demo` | redirect + robots disallow |

---

## 7. Recommended sitelink target pages

Google sitelinks are algorithmic. Eligibility improves with unique titles, crawlable content, clear nav/footer links, and stable HTTPS URLs—not only sitemap entries.

**Primary targets (after Phase 2 hardening):**

1. **`/all-courses`** — المواد  
2. **`/terms-and-conditions`** — الشروط والأحكام  
3. **Homepage sections promoted to real URLs** (recommended new public pages, not in-scope to build in Phase 1):  
   - من نحن  
   - الضمان الذهبي  
   - الأسئلة الشائعة  
   - **سياسة الخصوصية** (currently `#` / 404 — highest trust gap)

Do **not** expect sitelinks for login, cart, payment, or dashboards.

---

## 8. Exact files that need modification (Phase 2 — do not change yet)

### Code / config (this repo)

| File | Change |
|------|--------|
| `app/layout.tsx` | Add default `title` + `title.template`; optional `dir="rtl"`; align `metadataBase` to chosen canonical host |
| `app/page.tsx` | Align `openGraph.url` / images with chosen host |
| `components/StructuredData.tsx` | Fix `alternateName`; align `@id` / `url` to chosen host |
| `app/sitemap.ts` | Use chosen host; expand only when pages have real metadata |
| `app/robots.ts` | Sitemap URL host consistency; optionally disallow `/login`, `/cart`, `/payment` |
| `app/all-courses/` | Add metadata (layout or server wrapper) — title, description, canonical |
| `app/terms-and-conditions/` | Same |
| `app/course/[id]/page.tsx` | Prefer `generateMetadata` + proper notFound for missing courses (SSR data path; no UX redesign) |
| `app/teacher-profile/[id]/` | Same pattern if profiles should rank |
| `components/footer.tsx` | Fix privacy (and dead social) hrefs when pages exist |
| `package.json` | Rename off `my-v0-project` (hygiene) |
| `app/cart/page.tsx`, `app/payment/callback/page.tsx` | Align “Hosny” → chosen English brand (optional) |
| `components/partners-section.tsx` / `app/demo-links.tsx` | Remove or quarantine dummy/demo branding |

### Outside repo (required for Marcus / site name)

| Surface | Action |
|---------|--------|
| **Vercel domains** | Set permanent **301** apex↔www in one direction; match code canonical |
| **Google Search Console** | Inspect site name; request indexing; URL inspection; check for wrong site name association |
| **Google Business Profile** | Verify listing name/website is منصة حسني / husniacademy.com — not Marcus |
| **Citations / backlinks** | Search for third-party pages calling the domain “Marcus Theatre” |

---

## 9. Risks

| Risk | Notes |
|------|-------|
| Host flip without 301 + GSC | Temporary ranking / duplicate volatility |
| Bulk-adding soft-200 course URLs to sitemap | Soft-404 / quality issues in Google |
| `generateMetadata` on courses | Needs server data fetch; must not change cart/auth/payment behavior |
| Expecting code alone to fix “Marcus Theatre” | Unlikely; GSC/GBP/external cleanup required |
| Changing visible copy/layout under guise of SEO | Out of scope — avoid |

---

## 10. Phase 2 implementation plan (deferred — await approval)

1. **Pick one canonical host** (recommend: keep **www** as live host *or* non-www — but only one). Update Vercel to **301**, then align `metadataBase`, canonicals, OG URLs, JSON-LD, robots, sitemap.  
2. **Root metadata defaults** in `app/layout.tsx` (`title.template`: `%s | منصة حسني`).  
3. **Page metadata** for `/all-courses` and `/terms-and-conditions`.  
4. **JSON-LD cleanup** (remove `"منصة حسني Academy"`; keep Husni Academy / منصة حسني).  
5. **Course/`teacher-profile` SEO** via `generateMetadata` + real `notFound()` for missing entities (no visual redesign).  
6. **robots/sitemap** host fix; expand sitemap only for solid public pages.  
7. **Footer privacy** URL once a real page exists (content page can be Phase 2b).  
8. **Search Console / GBP** remediation for wrong site name.  
9. Optional hygiene: package name, partners demo, Hosny→Husni payment labels, OG image asset sized 1200×630.

**Do not** change visual design, layouts, auth flows, APIs, or DB behavior.

---

## 11. Verification plan (post Phase 2)

1. `curl -sIL` apex and www → confirm single **301** chain to canonical host.  
2. `curl` homepage + key routes with desktop / mobile / Googlebot → titles, canonicals, OG, robots match; HTML still identical across UAs.  
3. Confirm `/all-courses` and `/terms-and-conditions` have unique `<title>` and descriptions in **initial HTML**.  
4. Confirm invalid `/course/...` returns **404** (not soft-200).  
5. Fetch `/robots.txt` and `/sitemap.xml` → host matches canonical; no private routes.  
6. Google Search Console: URL Inspection + “Request indexing” for home and sitelink candidates.  
7. Search Console → Settings / site name (or equivalent) → confirm **منصة حسني / Husni Academy**.  
8. Google Business Profile website/name audit.  
9. Manual Google queries: `site:husniacademy.com`, brand queries; document whether “Marcus Theatre” persists (may take days–weeks).  
10. Rich Results / schema validator on homepage JSON-LD.

---

## 12. Conclusion

| Question | Answer |
|----------|--------|
| Is “Marcus Theatre” in the codebase? | **No** |
| Is it in live HTML for any tested UA? | **No** |
| Is the site compromised / cloaking? | **No** |
| Is current homepage metadata on-brand? | **Yes** |
| Are other public pages SEO-ready? | **No** (missing titles; CSR shells) |
| Is host canonicalization correct? | **No** (www live vs non-www tags; 307) |
| Primary fix for wrong Google name? | **External (GSC/GBP/citations) + strengthen on-site brand signals** |
| Ready for sitelinks? | **Not yet** — harden public page metadata, internal links, and host consistency first |

**Phase 1 complete. No production SEO code changes were applied. Await approval before Phase 2.**
