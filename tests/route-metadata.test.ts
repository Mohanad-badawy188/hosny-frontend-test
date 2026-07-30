import test from "node:test";
import assert from "node:assert/strict";
import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { homepageMetadata } from "@/lib/homepage-metadata";
import { rootMetadata } from "@/lib/root-metadata";
import {
  buildCourseNotFoundMetadata,
  buildCoursePageMetadata,
  buildPublicPageMetadata,
  buildTeacherNotFoundMetadata,
  buildTeacherProfileMetadata,
  resolveMetadataUrl,
} from "@/lib/page-metadata";
import { indexableRobots, noIndexRobots } from "@/lib/robots-metadata";
import { metadata as allCoursesMetadata } from "@/app/all-courses/layout";
import { metadata as termsMetadata } from "@/app/terms-and-conditions/layout";
import { metadata as authMetadata } from "@/app/(auth)/layout";
import { metadata as cartMetadata } from "@/app/cart/layout";
import { metadata as paymentMetadata } from "@/app/payment/layout";
import { metadata as studentMetadata } from "@/app/student/layout";
import { metadata as teacherMetadata } from "@/app/teacher/layout";
import { metadata as adminMetadata } from "@/app/admin/layout";
import { metadata as demoMetadata } from "@/app/demo/layout";

const PRODUCTION_ORIGIN = "https://www.husniacademy.com";

const FORBIDDEN_HOST_SNIPPETS = [
  "localhost",
  "127.0.0.1",
  "vercel.app",
  "onrender.com",
  "netlify.app",
  "railway.app",
  "herokuapp.com",
  "staging.",
];

const FORBIDDEN_BRAND_PATTERNS = [
  /747live/gi,
  /Marcus\s+Theatre/gi,
  /Marcus\s+Theater/gi,
];

function titleOf(meta: Metadata): string {
  if (typeof meta.title === "string") return meta.title;
  if (meta.title && typeof meta.title === "object" && "absolute" in meta.title) {
    return String(meta.title.absolute ?? "");
  }
  if (meta.title && typeof meta.title === "object" && "default" in meta.title) {
    return String(meta.title.default ?? "");
  }
  return "";
}

function descriptionOf(meta: Metadata): string {
  return typeof meta.description === "string" ? meta.description : "";
}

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

function robotsIndexOf(meta: Metadata): boolean | undefined {
  if (typeof meta.robots === "object" && meta.robots && "index" in meta.robots) {
    return meta.robots.index === false ? false : Boolean(meta.robots.index);
  }
  return undefined;
}

function serializeMetadataForCrawler(meta: Metadata): string {
  const title = titleOf(meta);
  const description = descriptionOf(meta);
  const canonical = resolveMetadataUrl(canonicalOf(meta) || "/");
  const ogUrl = resolveMetadataUrl(ogUrlOf(meta) || canonicalOf(meta) || "/");
  const ogTitle =
    meta.openGraph &&
    typeof meta.openGraph === "object" &&
    "title" in meta.openGraph &&
    meta.openGraph.title != null
      ? String(meta.openGraph.title)
      : title;
  const ogDescription =
    meta.openGraph &&
    typeof meta.openGraph === "object" &&
    "description" in meta.openGraph &&
    meta.openGraph.description != null
      ? String(meta.openGraph.description)
      : description;
  const robots =
    robotsIndexOf(meta) === false ? "noindex, nofollow" : "index, follow";

  return `<!DOCTYPE html>
<html lang="${siteConfig.language}">
<head>
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="robots" content="${robots}" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:title" content="${ogTitle}" />
  <meta property="og:description" content="${ogDescription}" />
  <meta property="og:url" content="${ogUrl}" />
  <meta property="og:locale" content="${siteConfig.locale}" />
</head>
<body></body>
</html>`;
}

function assertNoForbiddenContent(html: string, label: string) {
  for (const pattern of FORBIDDEN_BRAND_PATTERNS) {
    assert.equal(
      pattern.test(html),
      false,
      `${label} must not contain ${pattern}`,
    );
    pattern.lastIndex = 0;
  }
  const lower = html.toLowerCase();
  for (const snippet of FORBIDDEN_HOST_SNIPPETS) {
    assert.equal(
      lower.includes(snippet.toLowerCase()),
      false,
      `${label} must not contain host snippet "${snippet}"`,
    );
  }
}

function assertWwwUrl(url: string, label: string) {
  const absolute = resolveMetadataUrl(url);
  assert.ok(
    absolute.startsWith(`${PRODUCTION_ORIGIN}/`) ||
      absolute === PRODUCTION_ORIGIN,
    `${label} must use ${PRODUCTION_ORIGIN}, got ${absolute}`,
  );
}

const sampleCourseMeta = buildCoursePageMetadata(
  {
    id: "1fa32cd0-d630-4214-aca7-e456c8f860b4",
    title: "مقدمة في المحاسبة",
    subtitle: "دورة تأسيسية في مبادئ المحاسبة",
    description: "وصف أطول لل دورة لا يجب أن يُبتكر.",
  },
  "/course/1fa32cd0-d630-4214-aca7-e456c8f860b4",
);

const sampleTeacherMeta = buildTeacherProfileMetadata(
  {
    firstName: "أحمد",
    lastName: "علي",
    bio: "معلم متخصص في الرياضيات",
  },
  "/teacher-profile/teacher-sample-id",
);

const publicIndexable: Array<{ name: string; meta: Metadata }> = [
  { name: "homepage", meta: homepageMetadata },
  { name: "all-courses", meta: allCoursesMetadata },
  { name: "terms", meta: termsMetadata },
  { name: "course-sample", meta: sampleCourseMeta },
  { name: "teacher-sample", meta: sampleTeacherMeta },
];

const privateNoindex: Array<{ name: string; meta: Metadata }> = [
  { name: "auth", meta: authMetadata },
  { name: "cart", meta: cartMetadata },
  { name: "payment", meta: paymentMetadata },
  { name: "student", meta: studentMetadata },
  { name: "teacher", meta: teacherMetadata },
  { name: "admin", meta: adminMetadata },
  { name: "demo", meta: demoMetadata },
];

test("every public indexable route has a unique non-generic title", () => {
  const titles = publicIndexable.map(({ name, meta }) => {
    const title = titleOf(meta);
    assert.ok(title.length > 0, `${name} must have a title`);
    assert.notEqual(title.toLowerCase(), "home");
    assert.notEqual(title.toLowerCase(), "page");
    assert.notEqual(title.toLowerCase(), "website");
    assert.notEqual(title.toLowerCase(), "react app");
    assert.notEqual(title.toLowerCase(), "vite app");
    assert.notEqual(title.toLowerCase(), "login");
    return title;
  });
  assert.equal(new Set(titles).size, titles.length, "titles must be unique");
});

test("every public indexable route has exactly one www canonical and matching OG URL", () => {
  for (const { name, meta } of publicIndexable) {
    const canonical = canonicalOf(meta);
    assert.ok(canonical.length > 0, `${name} must declare a canonical`);
    assertWwwUrl(canonical, `${name} canonical`);

    const ogUrl = ogUrlOf(meta);
    assert.ok(ogUrl.length > 0, `${name} must declare og:url`);
    assertWwwUrl(ogUrl, `${name} og:url`);

    assert.equal(
      resolveMetadataUrl(canonical),
      resolveMetadataUrl(ogUrl),
      `${name} canonical and og:url must resolve to the same URL`,
    );

    assert.equal(robotsIndexOf(meta), true, `${name} must be indexable`);
    assert.ok(descriptionOf(meta).length > 0, `${name} must have a description`);
    assert.ok(
      meta.openGraph &&
        typeof meta.openGraph === "object" &&
        "title" in meta.openGraph &&
        meta.openGraph.title,
      `${name} must have og:title`,
    );
    assert.ok(
      meta.openGraph &&
        typeof meta.openGraph === "object" &&
        "description" in meta.openGraph &&
        meta.openGraph.description,
      `${name} must have og:description`,
    );
  }
});

test("private and transactional routes are noindex", () => {
  for (const { name, meta } of privateNoindex) {
    assert.equal(
      robotsIndexOf(meta),
      false,
      `${name} layout must set robots.index false`,
    );
    assert.deepEqual(meta.robots, noIndexRobots);
  }
});

test("public metadata HTML contains no forbidden brands or staging hosts", () => {
  for (const { name, meta } of publicIndexable) {
    const html = serializeMetadataForCrawler(meta);
    assert.match(html, /<title>/, `${name} metadata must emit a title tag`);
    assert.match(
      html,
      /rel="canonical"/,
      `${name} metadata must emit a canonical link`,
    );
    assert.match(
      html,
      new RegExp(PRODUCTION_ORIGIN.replace(/\./g, "\\.")),
      `${name} crawler HTML must include production origin`,
    );
    assertNoForbiddenContent(html, name);
  }
});

test("root metadataBase and helpers lock to www production origin", () => {
  assert.equal(String(rootMetadata.metadataBase), `${PRODUCTION_ORIGIN}/`);
  assert.equal(absoluteUrl("/"), PRODUCTION_ORIGIN);
  assert.equal(absoluteUrl("/all-courses"), `${PRODUCTION_ORIGIN}/all-courses`);
  assert.equal(
    typeof indexableRobots === "object" &&
      indexableRobots &&
      "index" in indexableRobots
      ? indexableRobots.index
      : undefined,
    true,
  );
  assert.equal(
    typeof noIndexRobots === "object" &&
      noIndexRobots &&
      "index" in noIndexRobots
      ? noIndexRobots.index
      : undefined,
    false,
  );
});

test("course and teacher builders use course data only and noindex not-found", () => {
  assert.equal(titleOf(sampleCourseMeta), "مقدمة في المحاسبة");
  assert.match(descriptionOf(sampleCourseMeta), /دورة تأسيسية/);
  assert.equal(
    canonicalOf(sampleCourseMeta),
    "/course/1fa32cd0-d630-4214-aca7-e456c8f860b4",
  );

  assert.equal(titleOf(sampleTeacherMeta), "أحمد علي");
  assert.equal(robotsIndexOf(buildCourseNotFoundMetadata()), false);
  assert.equal(robotsIndexOf(buildTeacherNotFoundMetadata()), false);

  const built = buildPublicPageMetadata({
    title: "جميع المواد",
    description: "وصف",
    path: "/all-courses",
  });
  assert.equal(canonicalOf(built), "/all-courses");
  assert.equal(robotsIndexOf(built), true);
});

test("static public layout metadata matches siteConfig routes", () => {
  assert.equal(canonicalOf(allCoursesMetadata), siteConfig.routes.allCourses);
  assert.equal(
    canonicalOf(termsMetadata),
    siteConfig.routes.termsAndConditions,
  );
  assert.equal(
    canonicalOf(homepageMetadata),
    "https://www.husniacademy.com/",
  );
});
