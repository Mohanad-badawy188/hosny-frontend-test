import test from "node:test";
import assert from "node:assert/strict";
import type { Metadata } from "next";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  CANONICAL_PRODUCTION_URL,
  absoluteUrl,
  homepageCanonicalUrl,
  siteConfig,
} from "@/lib/site-config";
import { homepageMetadata } from "@/lib/homepage-metadata";
import { rootMetadata } from "@/lib/root-metadata";
import { homepageStructuredDataJson } from "@/lib/homepage-structured-data";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { buildStaticSitemapEntries } from "@/lib/sitemap-entries";

const WWW = "https://www.husniacademy.com";
const HOME_CANONICAL = "https://www.husniacademy.com/";

const FORBIDDEN_IN_SEO = [
  /747live/gi,
  /Marcus\s+Theatre/gi,
  /Marcus\s+Theater/gi,
  /localhost/gi,
  /127\.0\.0\.1/g,
  /vercel\.app/gi,
  /onrender\.com/gi,
  /netlify\.app/gi,
  /railway\.app/gi,
  /herokuapp\.com/gi,
  /staging\./gi,
];

function canonicalOf(meta: Metadata): string {
  const canonical = meta.alternates?.canonical;
  if (typeof canonical === "string") return canonical;
  if (canonical && typeof canonical === "object" && "url" in canonical) {
    return String(canonical.url);
  }
  return "";
}

function ogUrlOf(meta: Metadata): string {
  if (
    meta.openGraph &&
    typeof meta.openGraph === "object" &&
    "url" in meta.openGraph &&
    meta.openGraph.url != null
  ) {
    return String(meta.openGraph.url);
  }
  return "";
}

function assertAuthorizedHost(url: string, label: string) {
  const parsed = new URL(url);
  assert.equal(parsed.protocol, "https:", `${label} must be https`);
  assert.equal(
    parsed.host,
    "www.husniacademy.com",
    `${label} must use www.husniacademy.com, got ${parsed.host}`,
  );
}

function serializeHomepageSeo(): string {
  const canonical = canonicalOf(homepageMetadata);
  const ogUrl = ogUrlOf(homepageMetadata);
  const title =
    typeof homepageMetadata.title === "string"
      ? homepageMetadata.title
      : siteConfig.defaultTitle;
  const description =
    typeof homepageMetadata.description === "string"
      ? homepageMetadata.description
      : "";
  const jsonLd = homepageStructuredDataJson();
  const sitemapXml = buildStaticSitemapEntries()
    .map((entry) => `<loc>${entry.url}</loc>`)
    .join("\n");
  const robotsMap = robots();
  const robotsSitemap =
    typeof robotsMap.sitemap === "string"
      ? robotsMap.sitemap
      : Array.isArray(robotsMap.sitemap)
        ? robotsMap.sitemap.join("\n")
        : "";

  return `<!DOCTYPE html>
<html lang="${siteConfig.language}">
<head>
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:url" content="${ogUrl}" />
  <meta property="og:site_name" content="${siteConfig.siteNameArabic}" />
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
${sitemapXml}
${robotsSitemap}
metadataBase=${String(rootMetadata.metadataBase)}
</body>
</html>`;
}

test("homepage declares exactly one absolute www canonical", () => {
  const canonical = canonicalOf(homepageMetadata);
  assert.ok(canonical.length > 0, "homepage must have a canonical");
  assert.equal(canonical, HOME_CANONICAL);
  assert.equal(homepageCanonicalUrl(), HOME_CANONICAL);
  assertAuthorizedHost(canonical, "homepage canonical");

  const alternates = homepageMetadata.alternates;
  assert.ok(alternates && typeof alternates === "object");
  const keys = Object.keys(alternates);
  assert.ok(keys.includes("canonical"));
  // Single canonical field — no languages/media alternate canonicals declared
  assert.equal(
    typeof alternates.canonical === "string" ||
      (alternates.canonical && typeof alternates.canonical === "object"),
    true,
  );
  assert.equal(alternates.languages, undefined);
});

test("homepage og:url matches the self-canonical", () => {
  assert.equal(ogUrlOf(homepageMetadata), HOME_CANONICAL);
  assert.equal(ogUrlOf(homepageMetadata), canonicalOf(homepageMetadata));
});

test("rendered SEO output rejects unauthorized brands and hosts", () => {
  const html = serializeHomepageSeo();
  assert.match(html, /rel="canonical"/);
  const canonicalMatches = html.match(/rel="canonical"/g);
  assert.equal(canonicalMatches?.length, 1, "exactly one canonical link");
  assert.ok(html.includes(`href="${HOME_CANONICAL}"`));

  for (const pattern of FORBIDDEN_IN_SEO) {
    pattern.lastIndex = 0;
    assert.equal(
      pattern.test(html),
      false,
      `SEO output must not match ${pattern}`,
    );
  }
});

test("sitemap and robots use www production host only", async () => {
  const entries = await sitemap();
  assert.ok(entries.length >= 1);
  for (const entry of entries) {
    assertAuthorizedHost(entry.url, `sitemap ${entry.url}`);
    assert.ok(
      entry.url.startsWith(`${WWW}/`) || entry.url === WWW,
      `sitemap URL must be under ${WWW}`,
    );
  }
  assert.equal(entries[0]?.url, HOME_CANONICAL);

  const robotsMap = robots();
  const sitemapUrl =
    typeof robotsMap.sitemap === "string"
      ? robotsMap.sitemap
      : Array.isArray(robotsMap.sitemap)
        ? robotsMap.sitemap[0]
        : "";
  assert.equal(sitemapUrl, `${WWW}/sitemap.xml`);
  assertAuthorizedHost(sitemapUrl!, "robots sitemap");
});

test("Googlebot and browsers share the same server metadata source (no UA fork)", () => {
  const pageSource = readFileSync(join(process.cwd(), "app/page.tsx"), "utf8");
  const layoutSource = readFileSync(
    join(process.cwd(), "app/layout.tsx"),
    "utf8",
  );
  const middlewareSource = readFileSync(
    join(process.cwd(), "middleware.ts"),
    "utf8",
  );

  assert.ok(pageSource.includes("homepageMetadata"));
  assert.ok(layoutSource.includes("rootMetadata"));
  assert.equal(pageSource.includes("Googlebot"), false);
  assert.equal(layoutSource.includes("Googlebot"), false);
  assert.equal(middlewareSource.toLowerCase().includes("user-agent"), false);
  assert.equal(middlewareSource.includes("Googlebot"), false);

  // Same module exports for all crawlers — no dual metadata paths
  assert.equal(CANONICAL_PRODUCTION_URL, WWW);
  assert.equal(String(rootMetadata.metadataBase), `${WWW}/`);
  assert.equal(absoluteUrl("/all-courses"), `${WWW}/all-courses`);
});

test("production metadata never falls back to localhost or preview URLs", () => {
  assert.equal(siteConfig.productionUrl, WWW);
  assert.equal(siteConfig.canonicalHost, "www.husniacademy.com");
  assert.ok(!siteConfig.productionUrl.includes("localhost"));
  assert.ok(!siteConfig.productionUrl.includes("vercel.app"));
  assert.ok(!String(rootMetadata.metadataBase).includes("localhost"));
});
