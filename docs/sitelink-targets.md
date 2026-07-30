# Sitelink target pages — Husni Academy

**Date:** 2026-07-31  
**Canonical origin:** `https://www.husniacademy.com`

Google selects sitelinks automatically. Configuring strong public pages and crawlable internal links may improve eligibility; **this document does not promise that sitelinks will appear.**

Source of truth: [`lib/site-config.ts`](../lib/site-config.ts) → `sitelinkTargetDefinitions` / `sitelinkTargets`.

---

## Selected pages

| Path | Arabic label | Why it qualifies | Linked from | Metadata | Sitemap |
|------|--------------|------------------|-------------|----------|---------|
| `/` | الصفحة الرئيسية | Brand homepage; unique title/description; indexable; self-canonical www | Navbar logo + الرئيسية; Footer «الصفحة الرئيسية» | Complete ([`homepageMetadata`](../lib/homepage-metadata.ts)) | Yes |
| `/all-courses` | المواد | Public course catalog; indexable; useful destination | Navbar «المواد»; Footer «المواد» | Complete ([`app/all-courses/layout.tsx`](../app/all-courses/layout.tsx)) | Yes |
| `/terms-and-conditions` | الشروط والأحكام | Public legal page; indexable | Footer «الشروط والأحكام»; signup terms checkbox | Complete ([`app/terms-and-conditions/layout.tsx`](../app/terms-and-conditions/layout.tsx)) | Yes |

All three return HTTP 200 on www without redirects (verified against production).

---

## Explicitly excluded

| Route / type | Reason |
|--------------|--------|
| `/login`, `/signup` | Public but **noindex** — sitelink targets must be indexable |
| `/student/*`, `/teacher/*`, `/admin/*` | Authenticated / private |
| `/cart`, `/payment/*` | Transactional noindex |
| `/demo` | Redirect / preview |
| `/course/[id]`, `/teacher-profile/[id]` | Dynamic public content (in sitemap when published) but not top-level sitelink candidates |
| About / Contact / Privacy as dedicated routes | **Do not exist** — not invented |

---

## Crawlable link changes

| Surface | Change |
|---------|--------|
| Navbar desktop/mobile | «الرئيسية» and «المواد» use `next/link`; hash sections use real `<a href="/#…">` with homepage smooth-scroll preserved |
| Footer | «من نحن» → `/#features-section` (was `#`); FAQ → `/#faq-section` |

Appearance and destinations unchanged; no new menu items.

---

## Related

- [`docs/external-canonical-investigation.md`](./external-canonical-investigation.md)
- [`docs/seo-cleanup-report.md`](./seo-cleanup-report.md)
