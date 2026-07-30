import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import {
  absoluteUrl,
  homepageCanonicalUrl,
  siteConfig,
  sitelinkTargetDefinitions,
} from "@/lib/site-config";
import { homepageMetadata } from "@/lib/homepage-metadata";
import { metadata as allCoursesMetadata } from "@/app/all-courses/layout";
import { metadata as termsMetadata } from "@/app/terms-and-conditions/layout";
import { buildStaticSitemapEntries } from "@/lib/sitemap-entries";

const WWW = "https://www.husniacademy.com";
const PRIVATE_PREFIXES = [
  "/admin",
  "/student",
  "/teacher/",
  "/login",
  "/signup",
  "/cart",
  "/payment",
  "/demo",
];

function titleOf(meta: Metadata): string {
  if (typeof meta.title === "string") return meta.title;
  return "";
}

function descriptionOf(meta: Metadata): string {
  return typeof meta.description === "string" ? meta.description : "";
}

function canonicalOf(meta: Metadata): string {
  const canonical = meta.alternates?.canonical;
  if (typeof canonical === "string") return canonical;
  return "";
}

function robotsIndexable(meta: Metadata): boolean {
  if (typeof meta.robots === "object" && meta.robots && "index" in meta.robots) {
    return meta.robots.index !== false;
  }
  return true;
}

function resolveCanonical(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http")) return pathOrUrl;
  if (pathOrUrl === "/") return homepageCanonicalUrl();
  return absoluteUrl(pathOrUrl);
}

const metadataByPath: Record<string, Metadata> = {
  "/": homepageMetadata,
  "/all-courses": allCoursesMetadata,
  "/terms-and-conditions": termsMetadata,
};

test("sitelinkTargetDefinitions drive siteConfig.sitelinkTargets", () => {
  assert.equal(sitelinkTargetDefinitions.length, 3);
  assert.deepEqual(
    [...siteConfig.sitelinkTargets],
    sitelinkTargetDefinitions.map((t) => t.path),
  );
  assert.deepEqual([...siteConfig.sitelinkTargets], [
    "/",
    "/all-courses",
    "/terms-and-conditions",
  ]);
});

test("no private or auth routes are selected as sitelink targets", () => {
  for (const path of siteConfig.sitelinkTargets) {
    for (const prefix of PRIVATE_PREFIXES) {
      assert.equal(
        path === prefix || path.startsWith(prefix),
        false,
        `${path} must not match private prefix ${prefix}`,
      );
    }
  }
});

test("every sitelink target has unique indexable metadata and www self-canonical", () => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const def of sitelinkTargetDefinitions) {
    const meta = metadataByPath[def.path];
    assert.ok(meta, `Missing metadata module for ${def.path}`);

    const title = titleOf(meta);
    const description = descriptionOf(meta);
    assert.ok(title.length > 0, `${def.path} needs a title`);
    assert.ok(description.length > 0, `${def.path} needs a description`);
    assert.equal(robotsIndexable(meta), true, `${def.path} must be indexable`);

    assert.equal(titles.has(title), false, `Duplicate title: ${title}`);
    assert.equal(
      descriptions.has(description),
      false,
      `Duplicate description on ${def.path}`,
    );
    titles.add(title);
    descriptions.add(description);

    const canonical = resolveCanonical(canonicalOf(meta));
    assert.ok(
      canonical.startsWith(`${WWW}/`) || canonical === WWW,
      `${def.path} canonical must use www: ${canonical}`,
    );
    if (def.path === "/") {
      assert.equal(canonical, homepageCanonicalUrl());
    } else {
      assert.equal(canonical, absoluteUrl(def.path));
    }
  }
});

test("every sitelink target is in the static sitemap", () => {
  const urls = new Set(buildStaticSitemapEntries().map((e) => e.url));
  for (const path of siteConfig.sitelinkTargets) {
    const expected =
      path === "/" ? homepageCanonicalUrl() : absoluteUrl(path);
    assert.ok(urls.has(expected), `Sitemap missing ${expected}`);
  }
});

test("every sitelink target has a crawlable href in navbar and footer sources", () => {
  const navbar = readFileSync(
    join(process.cwd(), "components/navbar.tsx"),
    "utf8",
  );
  const footer = readFileSync(
    join(process.cwd(), "components/footer.tsx"),
    "utf8",
  );

  // Homepage + catalog declared as real destinations; Link/a used (not window.location)
  assert.match(navbar, /href:\s*["']\/["']/);
  assert.match(navbar, /href:\s*["']\/all-courses["']/);
  assert.match(navbar, /<Link\b/);
  assert.equal(navbar.includes("window.location.href = link.href"), false);
  assert.equal(
    navbar.includes('window.location.href = "/#guarantee-section"'),
    false,
  );

  // Footer crawlable links for all three targets
  assert.match(footer, /href:\s*["']\/["']/);
  assert.match(footer, /href:\s*["']\/all-courses["']/);
  assert.match(footer, /href:\s*["']\/terms-and-conditions["']/);
  assert.ok(
    footer.includes("/terms-and-conditions"),
    "Footer must link to terms",
  );
});

test("live sitelink targets return HTTP 200 without redirect when network available", async (t) => {
  for (const path of siteConfig.sitelinkTargets) {
    const url = path === "/" ? `${WWW}/` : `${WWW}${path}`;
    let response: Response;
    try {
      response = await fetch(url, {
        method: "GET",
        redirect: "manual",
        headers: { "User-Agent": "HusniAcademy-SitelinkTest/1.0" },
      });
    } catch {
      t.skip(`Network unavailable for ${url}`);
      return;
    }

    assert.ok(
      response.status < 300 || response.status >= 400,
      `${url} must not redirect (got ${response.status})`,
    );
    assert.equal(response.status, 200, `${url} must return 200`);
  }
});
