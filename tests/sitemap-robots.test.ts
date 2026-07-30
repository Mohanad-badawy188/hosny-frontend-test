import test from "node:test";
import assert from "node:assert/strict";
import robots from "@/app/robots";
import {
  assertSitemapUrlAllowed,
  buildStaticSitemapEntries,
  courseToSitemapEntry,
  isSitemapEligibleCourse,
  isSitemapExcludedPath,
  parseReliableLastmod,
} from "@/lib/sitemap-entries";
import { siteConfig } from "@/lib/site-config";

const WWW = "https://www.husniacademy.com";
const HOME = `${WWW}/`;

test("static sitemap entries are www-only with homepage once", () => {
  const entries = buildStaticSitemapEntries();
  assert.equal(entries.length, 3);
  assert.equal(entries[0]?.url, HOME);

  const urls = entries.map((e) => e.url);
  assert.equal(new Set(urls).size, urls.length, "no duplicate static URLs");

  for (const entry of entries) {
    assertSitemapUrlAllowed(entry.url);
    assert.equal("lastModified" in entry && entry.lastModified != null, false);
  }

  assert.equal(urls.filter((u) => u === HOME).length, 1);
  assert.ok(urls.includes(`${WWW}/all-courses`));
  assert.ok(urls.includes(`${WWW}/terms-and-conditions`));
});

test("robots.txt sitemap line points at www sitemap.xml", () => {
  const map = robots();
  assert.equal(map.sitemap, `${WWW}/sitemap.xml`);
  assert.ok(map.rules);
  const rules = Array.isArray(map.rules) ? map.rules[0] : map.rules;
  assert.ok(rules);
  assert.equal(rules.allow, "/");
  const disallow = rules.disallow;
  const list = Array.isArray(disallow) ? disallow : [disallow];
  assert.ok(list.includes("/admin/"));
  assert.ok(list.includes("/teacher/"));
  assert.ok(list.includes("/student/"));
  assert.ok(list.includes("/demo"));
  assert.ok(list.includes("/login"));
  assert.ok(list.includes("/cart"));
  assert.ok(list.includes("/payment"));
  assert.ok(!list.some((d) => d === "/_next" || d === "/course"));
});

test("private and demo paths are excluded from sitemap eligibility", () => {
  assert.equal(isSitemapExcludedPath("/admin/dashboard"), true);
  assert.equal(isSitemapExcludedPath("/student/dashboard"), true);
  assert.equal(isSitemapExcludedPath("/teacher/dashboard"), true);
  assert.equal(isSitemapExcludedPath("/login"), true);
  assert.equal(isSitemapExcludedPath("/signup"), true);
  assert.equal(isSitemapExcludedPath("/cart"), true);
  assert.equal(isSitemapExcludedPath("/payment/callback"), true);
  assert.equal(isSitemapExcludedPath("/demo"), true);
  assert.equal(isSitemapExcludedPath("/"), false);
  assert.equal(isSitemapExcludedPath("/all-courses"), false);
  assert.equal(isSitemapExcludedPath("/course/abc"), false);
  assert.equal(isSitemapExcludedPath("/teacher-profile/abc"), false);
});

test("only PUBLISHED courses become sitemap entries", () => {
  assert.equal(
    isSitemapEligibleCourse({
      id: "1",
      slug: "intro-math",
      status: "PUBLISHED",
    }),
    true,
  );
  assert.equal(
    isSitemapEligibleCourse({
      id: "2",
      slug: "draft",
      status: "DRAFT",
    }),
    false,
  );
  assert.equal(
    isSitemapEligibleCourse({
      id: "3",
      slug: "pending",
      status: "PENDING_REVIEW",
    }),
    false,
  );
  assert.equal(
    isSitemapEligibleCourse({ id: "", status: "PUBLISHED" }),
    false,
  );

  const withDate = courseToSitemapEntry({
    id: "1fa32cd0-d630-4214-aca7-e456c8f860b4",
    slug: "accounting-101",
    status: "PUBLISHED",
    updatedAt: "2026-01-15T12:00:00.000Z",
  });
  assert.ok(withDate);
  assert.equal(withDate!.url, `${WWW}/course/accounting-101`);
  assert.ok(withDate!.lastModified instanceof Date);

  const withoutDate = courseToSitemapEntry({
    id: "1fa32cd0-d630-4214-aca7-e456c8f860b4",
    status: "PUBLISHED",
    updatedAt: "not-a-date",
  });
  assert.ok(withoutDate);
  assert.equal("lastModified" in withoutDate! && withoutDate!.lastModified != null, false);

  assert.equal(courseToSitemapEntry({ id: "x", status: "DRAFT" }), null);
});

test("parseReliableLastmod never invents build-time dates", () => {
  assert.equal(parseReliableLastmod(undefined), undefined);
  assert.equal(parseReliableLastmod(""), undefined);
  assert.equal(parseReliableLastmod("garbage"), undefined);
  const d = parseReliableLastmod("2025-06-01T00:00:00.000Z");
  assert.ok(d instanceof Date);
  assert.equal(d!.toISOString(), "2025-06-01T00:00:00.000Z");
});

test("assertSitemapUrlAllowed rejects apex and forbidden hosts", () => {
  assert.doesNotThrow(() => assertSitemapUrlAllowed(HOME));
  assert.throws(() => assertSitemapUrlAllowed("https://husniacademy.com/"));
  assert.throws(() => assertSitemapUrlAllowed("http://www.husniacademy.com/"));
  assert.throws(() =>
    assertSitemapUrlAllowed(`https://www.${["747", "live"].join("")}.bet/`),
  );
  assert.throws(() => assertSitemapUrlAllowed(`${WWW}/admin/dashboard`));
  assert.throws(() => assertSitemapUrlAllowed("https://localhost/"));
});

test("siteConfig sitelink targets match static sitemap paths", () => {
  assert.deepEqual([...siteConfig.sitelinkTargets], [
    "/",
    "/all-courses",
    "/terms-and-conditions",
  ]);
});
