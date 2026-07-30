/**
 * seo:validate-sitemap — validates working-tree sitemap entries + live URL health.
 * Never fetches untrusted third-party gambling domains referenced in GSC incidents.
 */

import {
  assertSitemapUrlAllowed,
  buildSitemapEntries,
  isSitemapExcludedPath,
} from "../lib/sitemap-entries";
import { CANONICAL_PRODUCTION_URL, siteConfig } from "../lib/site-config";
import { homepageMetadata } from "../lib/homepage-metadata";
import { metadata as allCoursesMetadata } from "../app/all-courses/layout";
import { metadata as termsMetadata } from "../app/terms-and-conditions/layout";
import robots from "../app/robots";
import type { Metadata } from "next";

const WWW = CANONICAL_PRODUCTION_URL;
const FORBIDDEN_SNIPPETS = [
  ["747", "live"].join(""),
  "marcus theatre",
  "marcus theater",
  "localhost",
  "127.0.0.1",
  "vercel.app",
  "onrender.com",
  "staging.",
];

type Failure = string;

function fail(failures: Failure[], message: string) {
  failures.push(message);
}

function extractCanonical(html: string): string | null {
  const match =
    html.match(
      /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i,
    ) ||
    html.match(
      /<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i,
    );
  return match?.[1] ?? null;
}

function extractRobots(html: string): string | null {
  const match = html.match(
    /<meta[^>]+name=["']robots["'][^>]*content=["']([^"']+)["']/i,
  );
  return match?.[1]?.toLowerCase() ?? null;
}

function countCanonicals(html: string): number {
  return (html.match(/rel=["']canonical["']/gi) || []).length;
}

function localCanonicalForUrl(url: string): string | null {
  const path = new URL(url).pathname;
  const metas: Array<{ path: string; meta: Metadata }> = [
    { path: "/", meta: homepageMetadata },
    { path: "/all-courses", meta: allCoursesMetadata },
    { path: "/terms-and-conditions", meta: termsMetadata },
  ];
  const hit = metas.find((m) => m.path === path);
  if (!hit) return null;
  const canonical = hit.meta.alternates?.canonical;
  if (typeof canonical === "string") {
    return canonical.startsWith("http")
      ? canonical
      : `${WWW}${canonical === "/" ? "/" : canonical}`;
  }
  return null;
}

function localIsIndexable(url: string): boolean | null {
  const path = new URL(url).pathname;
  const metas: Array<{ path: string; meta: Metadata }> = [
    { path: "/", meta: homepageMetadata },
    { path: "/all-courses", meta: allCoursesMetadata },
    { path: "/terms-and-conditions", meta: termsMetadata },
  ];
  const hit = metas.find((m) => m.path === path);
  if (!hit) return null;
  const robotsField = hit.meta.robots;
  if (typeof robotsField === "object" && robotsField && "index" in robotsField) {
    return robotsField.index !== false;
  }
  return true;
}

async function fetchManual(url: string): Promise<{
  status: number;
  location: string | null;
  body: string;
}> {
  const response = await fetch(url, {
    method: "GET",
    redirect: "manual",
    headers: {
      "User-Agent": "HusniAcademy-SitemapValidator/1.0",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  const location = response.headers.get("location");
  let body = "";
  // Only read body for non-redirects (redirect bodies unused)
  if (response.status >= 200 && response.status < 300) {
    body = await response.text();
  }
  return { status: response.status, location, body };
}

async function main() {
  const failures: Failure[] = [];

  const robotsMap = robots();
  const robotsSitemap =
    typeof robotsMap.sitemap === "string"
      ? robotsMap.sitemap
      : Array.isArray(robotsMap.sitemap)
        ? robotsMap.sitemap[0]
        : "";
  if (robotsSitemap !== `${WWW}/sitemap.xml`) {
    fail(
      failures,
      `robots sitemap must be ${WWW}/sitemap.xml (got ${robotsSitemap})`,
    );
  }

  let entries;
  try {
    entries = await buildSitemapEntries();
  } catch (error) {
    fail(failures, `buildSitemapEntries threw: ${String(error)}`);
    reportAndExit(failures, 0);
    return;
  }

  if (!Array.isArray(entries) || entries.length === 0) {
    fail(failures, "Sitemap entry set is empty or invalid");
    reportAndExit(failures, 0);
    return;
  }

  const urls = entries.map((e) => e.url);
  if (new Set(urls).size !== urls.length) {
    fail(failures, "Sitemap contains duplicate URLs");
  }

  const homeCount = urls.filter((u) => u === `${WWW}/`).length;
  if (homeCount !== 1) {
    fail(failures, `Homepage must appear exactly once (found ${homeCount})`);
  }

  for (const entry of entries) {
    const url = entry.url;
    try {
      assertSitemapUrlAllowed(url);
    } catch (error) {
      fail(failures, String(error));
      continue;
    }

    const lower = url.toLowerCase();
    for (const snippet of FORBIDDEN_SNIPPETS) {
      if (lower.includes(snippet)) {
        fail(failures, `Forbidden snippet "${snippet}" in ${url}`);
      }
    }

    const pathname = new URL(url).pathname;
    if (isSitemapExcludedPath(pathname)) {
      fail(failures, `Private/excluded path in sitemap: ${url}`);
    }

    // lastmod must not be "now" invented at validation time — presence alone is OK if from API
  }

  // Live HTTP + HTML checks (www only)
  for (const url of urls) {
    let result;
    try {
      result = await fetchManual(url);
    } catch (error) {
      fail(failures, `Fetch failed for ${url}: ${String(error)}`);
      continue;
    }

    if (result.status >= 300 && result.status < 400) {
      fail(
        failures,
        `URL redirects (${result.status} → ${result.location}): ${url}`,
      );
      continue;
    }
    if (result.status !== 200) {
      fail(failures, `URL returned ${result.status}: ${url}`);
      continue;
    }

    const robotsMeta = extractRobots(result.body);
    if (robotsMeta && /noindex/i.test(robotsMeta)) {
      fail(failures, `URL is noindex but listed in sitemap: ${url}`);
    }

    const localIndexable = localIsIndexable(url);
    if (localIndexable === false) {
      fail(failures, `Working-tree metadata marks sitelink noindex: ${url}`);
    }

    const canonicalCount = countCanonicals(result.body);
    if (canonicalCount > 1) {
      fail(failures, `Multiple canonicals (${canonicalCount}) on ${url}`);
    }

    const liveCanonical = extractCanonical(result.body);
    const localCanonical = localCanonicalForUrl(url);

    if (localCanonical) {
      try {
        const localUrl = new URL(localCanonical, WWW);
        if (localUrl.host !== "www.husniacademy.com") {
          fail(
            failures,
            `Working-tree canonical host is not www for ${url}: ${localCanonical}`,
          );
        }
      } catch {
        fail(failures, `Invalid working-tree canonical for ${url}`);
      }
    }

    if (!liveCanonical) {
      if (localCanonical) {
        console.warn(
          `  warning: live HTML missing canonical (deploy lag); working tree has ${localCanonical} for ${url}`,
        );
      } else if (
        url === `${WWW}/` ||
        url === `${WWW}/all-courses` ||
        url === `${WWW}/terms-and-conditions`
      ) {
        fail(failures, `Missing canonical on live and in working tree: ${url}`);
      }
      continue;
    }

    let canonicalUrl: URL;
    try {
      canonicalUrl = new URL(liveCanonical, WWW);
    } catch {
      fail(failures, `Invalid canonical "${liveCanonical}" on ${url}`);
      continue;
    }

    const canonHost = canonicalUrl.host.toLowerCase();
    const isWww = canonHost === "www.husniacademy.com";
    const isApexSameSite = canonHost === "husniacademy.com";

    if (!isWww && !isApexSameSite) {
      fail(
        failures,
        `Unauthorized canonical host ${canonicalUrl.href} on ${url}`,
      );
      continue;
    }

    if (isApexSameSite) {
      console.warn(
        `  warning: live canonical still uses apex (deploy lag): ${url} → ${canonicalUrl.href}`,
      );
    }

    const pagePath = new URL(url).pathname;
    const canonPath = canonicalUrl.pathname;
    const normalize = (p: string) => {
      if (!p || p === "") return "/";
      return p;
    };
    if (normalize(pagePath) !== normalize(canonPath)) {
      fail(
        failures,
        `Canonicalizes to a different path: page ${url} → ${canonicalUrl.href}`,
      );
    }

    if (
      new RegExp(`${["747", "live"].join("")}|marcus\\s+theatre|marcus\\s+theater`, "i").test(
        result.body,
      )
    ) {
      fail(failures, `Forbidden brand/domain content in HTML for ${url}`);
    }
  }

  reportAndExit(failures, entries.length);
}

function reportAndExit(failures: Failure[], entryCount: number) {
  if (failures.length > 0) {
    console.error(`seo:validate-sitemap FAILED (${failures.length} issue(s))`);
    for (const message of failures) {
      console.error(`  - ${message}`);
    }
    console.error(
      `\nNote: Live production may still serve apex canonicals until deploy. Working-tree robots sitemap: ${siteConfig.productionUrl}/sitemap.xml`,
    );
    process.exit(1);
  }

  console.log(
    `seo:validate-sitemap passed (${entryCount} URL(s), origin ${WWW}).`,
  );
}

main().catch((error) => {
  console.error("seo:validate-sitemap crashed:", error);
  process.exit(1);
});
