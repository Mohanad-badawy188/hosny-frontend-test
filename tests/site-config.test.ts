import test from "node:test";
import assert from "node:assert/strict";
import {
  CANONICAL_PRODUCTION_URL,
  absoluteUrl,
  absoluteUrlWithTrailingSlash,
  assertRequiredSiteConfig,
  assertValidProductionUrl,
  homepageCanonicalUrl,
  isForbiddenProductionHost,
  resolveProductionUrl,
  siteConfig,
  socialProfileUrls,
} from "@/lib/site-config";
import { brand } from "@/lib/brand";

test("siteConfig exposes required SEO identity fields", () => {
  assert.equal(siteConfig.siteName, "Husni Academy");
  assert.equal(siteConfig.siteNameArabic, "منصة حسني");
  assert.equal(siteConfig.shortName, "حسني");
  assert.equal(siteConfig.productionUrl, CANONICAL_PRODUCTION_URL);
  assert.equal(siteConfig.canonicalHost, "www.husniacademy.com");
  assert.equal(siteConfig.locale, "ar_SA");
  assert.deepEqual([...siteConfig.supportedLocales], ["ar"]);
  assert.equal(siteConfig.logo, "/13-02.png");
  assert.equal(siteConfig.favicon, "/favi.png");
  assert.equal(siteConfig.ogImage, "/13-02.png");
  assert.equal(siteConfig.organizationType, "EducationalOrganization");
  assert.equal(siteConfig.contact.email, "info@husniacademy.com");
  assert.equal(siteConfig.contact.phone, "+966503617817");
  assert.ok(siteConfig.defaultDescription.length > 0);
  assert.ok(siteConfig.defaultDescriptionEn.length > 0);
  assert.ok(siteConfig.defaultTitle.length > 0);
  assert.match(siteConfig.titleTemplate, /%s/);
  assert.deepEqual([...siteConfig.alternateNames], [
    "Husni Academy",
    "husni academy",
    "منصة حسني",
    "حسني",
  ]);
  assert.deepEqual([...siteConfig.sitelinkTargets], [
    "/",
    "/all-courses",
    "/terms-and-conditions",
  ]);
});

test("brand facade mirrors siteConfig without duplicating identity", () => {
  assert.equal(brand.nameAr, siteConfig.siteNameArabic);
  assert.equal(brand.nameEn, siteConfig.siteName);
  assert.equal(brand.canonicalOrigin, siteConfig.productionUrl);
  assert.equal(brand.logoPath, siteConfig.logo);
  assert.equal(brand.instagramUrl, siteConfig.social.instagram);
  assert.equal(brand.email, siteConfig.contact.email);
  assert.equal(brand.phone, siteConfig.contact.phone);
});

test("assertValidProductionUrl accepts the canonical origin", () => {
  assert.equal(
    assertValidProductionUrl(CANONICAL_PRODUCTION_URL),
    CANONICAL_PRODUCTION_URL,
  );
  assert.equal(
    assertValidProductionUrl(`${CANONICAL_PRODUCTION_URL}/`),
    CANONICAL_PRODUCTION_URL,
  );
});

test("assertValidProductionUrl rejects localhost, preview, and staging hosts", () => {
  const forbidden = [
    "http://localhost:3000",
    "https://localhost",
    "https://127.0.0.1",
    "https://hosny-2.vercel.app",
    "https://hosny-qszt.onrender.com",
    "https://app.netlify.app",
    "https://staging.husniacademy.com",
    "http://www.husniacademy.com",
    "https://www.husniacademy.com/path",
    "not-a-url",
  ];

  for (const url of forbidden) {
    assert.throws(() => assertValidProductionUrl(url), Error);
  }
});

test("isForbiddenProductionHost flags disallowed hosts", () => {
  assert.equal(isForbiddenProductionHost("localhost"), true);
  assert.equal(isForbiddenProductionHost("127.0.0.1"), true);
  assert.equal(isForbiddenProductionHost("foo.vercel.app"), true);
  assert.equal(isForbiddenProductionHost("bar.onrender.com"), true);
  assert.equal(isForbiddenProductionHost("www.husniacademy.com"), false);
});

test("resolveProductionUrl never falls back to localhost", () => {
  const resolved = resolveProductionUrl({
    canonicalUrl: CANONICAL_PRODUCTION_URL,
  });
  assert.equal(resolved, CANONICAL_PRODUCTION_URL);
  assert.doesNotMatch(resolved, /localhost|127\.0\.0\.1|vercel\.app/i);
});

test("resolveProductionUrl requires env override to match canonical", () => {
  assert.equal(
    resolveProductionUrl({
      canonicalUrl: CANONICAL_PRODUCTION_URL,
      envSiteUrl: CANONICAL_PRODUCTION_URL,
    }),
    CANONICAL_PRODUCTION_URL,
  );

  assert.throws(
    () =>
      resolveProductionUrl({
        canonicalUrl: CANONICAL_PRODUCTION_URL,
        envSiteUrl: "https://hosny-2.vercel.app",
      }),
    /not allowed|must exactly match/i,
  );

  assert.throws(
    () =>
      resolveProductionUrl({
        canonicalUrl: CANONICAL_PRODUCTION_URL,
        envSiteUrl: "https://example.com",
      }),
    /must exactly match/,
  );
});

test("assertRequiredSiteConfig throws when a required field is empty", () => {
  assert.throws(
    () =>
      assertRequiredSiteConfig({
        siteName: "Husni Academy",
        siteNameArabic: "منصة حسني",
        shortName: "",
        productionUrl: CANONICAL_PRODUCTION_URL,
        defaultTitle: "title",
        titleTemplate: "%s | منصة حسني",
        defaultDescription: "desc",
        locale: "ar_SA",
        logo: "/13-02.png",
        favicon: "/favi.png",
        organizationType: "EducationalOrganization",
        canonicalHost: "www.husniacademy.com",
      }),
    /shortName/,
  );
});

test("absoluteUrl builds paths from the production origin only", () => {
  assert.equal(absoluteUrl(), CANONICAL_PRODUCTION_URL);
  assert.equal(absoluteUrl("/"), CANONICAL_PRODUCTION_URL);
  assert.equal(
    absoluteUrl("/all-courses"),
    `${CANONICAL_PRODUCTION_URL}/all-courses`,
  );
  assert.equal(
    absoluteUrl("terms-and-conditions"),
    `${CANONICAL_PRODUCTION_URL}/terms-and-conditions`,
  );
});

test("homepageCanonicalUrl is absolute www with trailing slash", () => {
  assert.equal(homepageCanonicalUrl(), `${CANONICAL_PRODUCTION_URL}/`);
  assert.equal(absoluteUrlWithTrailingSlash("/"), `${CANONICAL_PRODUCTION_URL}/`);
  assert.equal(
    absoluteUrlWithTrailingSlash("/all-courses"),
    `${CANONICAL_PRODUCTION_URL}/all-courses`,
  );
});

test("socialProfileUrls returns only verified profiles", () => {
  const urls = socialProfileUrls();
  assert.deepEqual(urls, [siteConfig.social.instagram]);
  assert.ok(urls.every((url) => url.startsWith("https://")));
});
