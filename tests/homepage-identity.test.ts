import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { absoluteUrl, homepageCanonicalUrl, siteConfig } from "@/lib/site-config";
import {
  buildHomepageStructuredData,
  homepageStructuredDataJson,
} from "@/lib/homepage-structured-data";
import { rootMetadata } from "@/lib/root-metadata";
import { homepageMetadata } from "@/lib/homepage-metadata";
import manifest from "@/app/manifest";

const FORBIDDEN_BRAND_PATTERNS = [
  /747live/gi,
  /Marcus\s+Theatre/gi,
  /Marcus\s+Theater/gi,
  /my-v0-project/g,
  /Hosny\s+Learning\s+Platform/gi,
  /\bKanba\b/g,
  /\bIdeaa\b/g,
  /\bTreva\b/g,
  /\bKyan\b/g,
  /\bLiua\b/g,
];

/** Composite HTML mirroring crawler-visible homepage identity (head + JSON-LD + H1). */
function buildHomepageIdentityHtml(): string {
  const canonical = homepageCanonicalUrl();
  const ogTitle =
    typeof homepageMetadata.openGraph === "object" &&
    homepageMetadata.openGraph &&
    "title" in homepageMetadata.openGraph
      ? String(homepageMetadata.openGraph.title)
      : siteConfig.defaultTitle;
  const ogSiteName =
    typeof homepageMetadata.openGraph === "object" &&
    homepageMetadata.openGraph &&
    "siteName" in homepageMetadata.openGraph
      ? String(homepageMetadata.openGraph.siteName)
      : siteConfig.siteNameArabic;

  const title =
    typeof homepageMetadata.title === "string"
      ? homepageMetadata.title
      : siteConfig.defaultTitle;

  const jsonLd = homepageStructuredDataJson();

  return `<!DOCTYPE html>
<html lang="${siteConfig.language}">
<head>
  <title>${title}</title>
  <meta name="application-name" content="${rootMetadata.applicationName ?? ""}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${ogTitle}" />
  <meta property="og:site_name" content="${ogSiteName}" />
  <meta property="og:url" content="${canonical}" />
  <link rel="icon" href="${siteConfig.favicon}" />
  <link rel="apple-touch-icon" href="${siteConfig.logo}" />
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <h1>
    <span>${siteConfig.siteNameArabic}</span>
    <span>بوابتك للتفوق الجامعي</span>
  </h1>
  <p>تجربة تعليمية مصممة بعناية، تمنحك وضوحًا في الفهم وثقة في الأداء.</p>
</body>
</html>`;
}

function parseJsonLdFromHtml(
  html: string,
): ReturnType<typeof buildHomepageStructuredData> {
  const match = html.match(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
  );
  assert.ok(match, "Expected application/ld+json script in homepage HTML");
  return JSON.parse(match[1]!) as ReturnType<
    typeof buildHomepageStructuredData
  >;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

test("homepage HTML has correct title and official site name", () => {
  const html = buildHomepageIdentityHtml();
  assert.match(
    html,
    new RegExp(`<title>${escapeRegExp(siteConfig.defaultTitle)}</title>`),
  );
  assert.ok(html.includes(siteConfig.siteNameArabic));
  assert.ok(html.includes(siteConfig.siteName));
  assert.match(
    html,
    new RegExp(
      `application-name" content="${escapeRegExp(siteConfig.siteNameArabic)}"`,
    ),
  );
});

test("homepage HTML has no forbidden old branding", () => {
  const html = buildHomepageIdentityHtml();
  for (const pattern of FORBIDDEN_BRAND_PATTERNS) {
    pattern.lastIndex = 0;
    assert.equal(
      pattern.test(html),
      false,
      `Forbidden branding matched: ${pattern}`,
    );
  }
});

test("homepage HTML has correct canonical and og:site_name", () => {
  const html = buildHomepageIdentityHtml();
  const canonical = homepageCanonicalUrl();
  assert.equal(canonical, "https://www.husniacademy.com/");
  assert.ok(
    html.includes(`rel="canonical" href="${canonical}"`),
    `Expected canonical ${canonical}`,
  );
  assert.ok(
    html.includes(
      `property="og:site_name" content="${siteConfig.siteNameArabic}"`,
    ),
  );
  assert.ok(
    html.includes(`property="og:title" content="${siteConfig.defaultTitle}"`),
  );
  assert.ok(
    html.includes(`property="og:url" content="${canonical}"`),
    `Expected og:url ${canonical}`,
  );
});

test("homepage HTML has valid WebSite and Organization JSON-LD", () => {
  const html = buildHomepageIdentityHtml();
  const data = parseJsonLdFromHtml(html);
  const homeUrl = homepageCanonicalUrl();

  assert.equal(data["@context"], "https://schema.org");
  assert.ok(Array.isArray(data["@graph"]));
  assert.equal(data["@graph"].length, 2);

  const org = data["@graph"].find(
    (node) => node["@type"] === "EducationalOrganization",
  );
  const website = data["@graph"].find((node) => node["@type"] === "WebSite");

  assert.ok(org, "EducationalOrganization node missing");
  assert.ok(website, "WebSite node missing");

  assert.equal(org["@id"], `${siteConfig.productionUrl}/#organization`);
  assert.equal(org.name, siteConfig.siteNameArabic);
  assert.equal(org.url, homeUrl);
  assert.deepEqual(org.alternateName, [...siteConfig.alternateNames]);
  assert.ok(
    Array.isArray(org.alternateName) &&
      org.alternateName.includes("Husni Academy") &&
      org.alternateName.includes("منصة حسني") &&
      org.alternateName.includes("حسني"),
  );

  const logo = org.logo as { "@type": string; url: string };
  assert.equal(logo["@type"], "ImageObject");
  assert.equal(logo.url, absoluteUrl(siteConfig.logo));
  assert.ok(String(logo.url).startsWith("https://"));

  assert.deepEqual(org.sameAs, [siteConfig.social.instagram]);
  assert.ok(!("aggregateRating" in org));
  assert.ok(!("review" in org));
  assert.ok(!("award" in org));

  assert.equal(website["@id"], `${siteConfig.productionUrl}/#website`);
  assert.equal(website.name, siteConfig.siteNameArabic);
  assert.equal(website.url, homeUrl);
  assert.equal(website.inLanguage, "ar");
  assert.deepEqual(website.alternateName, [...siteConfig.alternateNames]);
  assert.ok(!("potentialAction" in website));

  const raw = homepageStructuredDataJson();
  assert.doesNotThrow(() => JSON.parse(raw));
  assert.doesNotMatch(raw, /undefined/);
});

test("homepage HTML has exactly one primary H1 with official brand", () => {
  const html = buildHomepageIdentityHtml();
  const h1Matches = html.match(/<h1[\s>]/g);
  assert.equal(h1Matches?.length, 1);

  const h1Block = html.match(/<h1[\s\S]*?<\/h1>/);
  assert.ok(h1Block);
  assert.ok(h1Block[0]!.includes(siteConfig.siteNameArabic));
});

test("root and homepage metadata expose required identity fields", () => {
  assert.equal(rootMetadata.applicationName, siteConfig.siteNameArabic);
  assert.ok(rootMetadata.metadataBase);
  assert.equal(
    String(rootMetadata.metadataBase),
    `${siteConfig.productionUrl}/`,
  );

  const titleConfig = rootMetadata.title;
  assert.ok(titleConfig && typeof titleConfig === "object");
  assert.equal(
    (titleConfig as { default?: string }).default,
    siteConfig.defaultTitle,
  );
  assert.equal(
    (titleConfig as { template?: string }).template,
    siteConfig.titleTemplate,
  );

  assert.equal(homepageMetadata.title, siteConfig.defaultTitle);
  assert.ok(
    homepageMetadata.alternates &&
      typeof homepageMetadata.alternates === "object" &&
      homepageMetadata.alternates.canonical === homepageCanonicalUrl(),
  );

  const og = homepageMetadata.openGraph;
  assert.ok(og && typeof og === "object");
  assert.equal(
    (og as { siteName?: string }).siteName,
    siteConfig.siteNameArabic,
  );

  const layoutSource = readFileSync(
    join(process.cwd(), "app/layout.tsx"),
    "utf8",
  );
  assert.ok(layoutSource.includes("rootMetadata"));
  const pageSource = readFileSync(join(process.cwd(), "app/page.tsx"), "utf8");
  assert.ok(pageSource.includes("homepageMetadata"));
});

test("web app manifest uses official name and short_name", () => {
  const m = manifest();
  assert.equal(m.name, siteConfig.siteNameArabic);
  assert.equal(m.short_name, siteConfig.shortName);
  assert.ok(m.icons && m.icons.length >= 1);
  assert.ok(m.icons!.some((icon) => icon.src === siteConfig.favicon));
  assert.ok(m.icons!.some((icon) => icon.src === siteConfig.logo));
});

test("hero section wires H1 brand from siteConfig", () => {
  const heroSource = readFileSync(
    join(process.cwd(), "components/hero-section.tsx"),
    "utf8",
  );
  assert.ok(heroSource.includes("siteConfig.siteNameArabic"));
  assert.match(heroSource, /<h1[\s\S]*?siteConfig\.siteNameArabic/);
  const h1Count = (heroSource.match(/<h1\b/g) ?? []).length;
  assert.equal(h1Count, 1);
});

test("StructuredData component emits builder JSON via ld+json script", () => {
  const source = readFileSync(
    join(process.cwd(), "components/StructuredData.tsx"),
    "utf8",
  );
  assert.ok(source.includes("homepageStructuredDataJson"));
  assert.ok(source.includes('type="application/ld+json"'));
  assert.ok(source.includes("dangerouslySetInnerHTML"));

  const built = buildHomepageStructuredData();
  const raw = homepageStructuredDataJson();
  assert.deepEqual(JSON.parse(raw), built);
});
