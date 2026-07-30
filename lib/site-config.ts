/**
 * Central, strongly typed SEO & brand configuration for منصة حسني (Husni Academy).
 * Prefer importing from here (or via `@/lib/brand`) instead of scattering brand literals.
 */

/** Canonical production origin — never derive from VERCEL_URL / preview / localhost. */
export const CANONICAL_PRODUCTION_URL = "https://www.husniacademy.com" as const;

const FORBIDDEN_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\.0\.0\.1$/,
  /^0\.0\.0\.0$/,
  /\.vercel\.app$/i,
  /\.onrender\.com$/i,
  /\.netlify\.app$/i,
  /\.railway\.app$/i,
  /\.herokuapp\.com$/i,
  /^staging\./i,
  /\.staging\./i,
] as const;

export type SiteSocialProfiles = {
  instagram: string;
  facebook?: string;
  twitter?: string;
  youtube?: string;
  linkedin?: string;
  tiktok?: string;
  telegram?: string;
};

export type SiteContact = {
  email: string;
  phone: string;
  addressCountry: string;
};

export type SiteRoutes = {
  home: "/";
  allCourses: "/all-courses";
  termsAndConditions: "/terms-and-conditions";
};

/** Strongest public indexable pages suitable for Google sitelink consideration. */
export type SitelinkTargetDefinition = {
  path: "/" | "/all-courses" | "/terms-and-conditions";
  labelAr: string;
  purpose: string;
  linkedFrom: readonly string[];
};

/**
 * Canonical sitelink candidate catalog — existing public indexable routes only.
 * Google selects sitelinks automatically; this does not guarantee they appear.
 */
export const sitelinkTargetDefinitions = [
  {
    path: "/",
    labelAr: "الصفحة الرئيسية",
    purpose:
      "Brand homepage for منصة حسني / Husni Academy — primary public landing page.",
    linkedFrom: ["navbar", "footer"] as const,
  },
  {
    path: "/all-courses",
    labelAr: "المواد",
    purpose:
      "Public course catalog — browse published educational materials without authentication.",
    linkedFrom: ["navbar", "footer"] as const,
  },
  {
    path: "/terms-and-conditions",
    labelAr: "الشروط والأحكام",
    purpose:
      "Public terms and conditions — legal information for the academy.",
    linkedFrom: ["footer", "signup"] as const,
  },
] as const satisfies readonly SitelinkTargetDefinition[];

export type SiteConfig = {
  siteName: string;
  siteNameArabic: string;
  shortName: string;
  productionUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  defaultDescriptionEn: string;
  locale: string;
  supportedLocales: readonly string[];
  language: string;
  logo: string;
  favicon: string;
  /** Default Open Graph / Twitter share image (absolute path under public/). */
  ogImage: string;
  social: SiteSocialProfiles;
  organizationType: "EducationalOrganization";
  contact: SiteContact;
  canonicalHost: string;
  routes: SiteRoutes;
  sitelinkTargetDefinitions: typeof sitelinkTargetDefinitions;
  sitelinkTargets: readonly string[];
  packageName: string;
  keywords: string;
  shortDescription: string;
  alternateNames: readonly string[];
};

export function isForbiddenProductionHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase();
  return FORBIDDEN_HOST_PATTERNS.some((pattern) => pattern.test(host));
}

/**
 * Validates that a URL is an absolute https production origin (no path/query/hash).
 * Rejects localhost, preview, and staging hosts.
 */
export function assertValidProductionUrl(url: string): string {
  const trimmed = url.trim().replace(/\/+$/, "");

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(
      `Invalid production URL "${url}". Expected an absolute https URL such as ${CANONICAL_PRODUCTION_URL}.`,
    );
  }

  if (parsed.protocol !== "https:") {
    throw new Error(
      `Production URL must use https (got "${parsed.protocol}"). Never use http or relative URLs for canonical SEO.`,
    );
  }

  if (parsed.username || parsed.password) {
    throw new Error("Production URL must not include credentials.");
  }

  if (parsed.pathname !== "/" || parsed.search || parsed.hash) {
    throw new Error(
      `Production URL must be an origin only (no path, query, or hash). Got "${trimmed}".`,
    );
  }

  if (isForbiddenProductionHost(parsed.hostname)) {
    throw new Error(
      `Production URL host "${parsed.hostname}" is not allowed for canonical SEO (localhost, Vercel preview, Render, or staging). Use ${CANONICAL_PRODUCTION_URL}.`,
    );
  }

  return trimmed;
}

export type ResolveProductionUrlOptions = {
  /** Hardcoded canonical origin (source of truth). */
  canonicalUrl?: string;
  /** Optional NEXT_PUBLIC_SITE_URL — if set, must exactly match canonical. */
  envSiteUrl?: string | undefined;
};

/**
 * Resolves the production site URL.
 * Never falls back to localhost, VERCEL_URL, or preview URLs.
 * NEXT_PUBLIC_SITE_URL is optional; when set it must exactly match the canonical origin.
 */
export function resolveProductionUrl(
  options: ResolveProductionUrlOptions = {},
): string {
  const canonicalUrl = options.canonicalUrl ?? CANONICAL_PRODUCTION_URL;
  const envSiteUrl = options.envSiteUrl;

  const validatedCanonical = assertValidProductionUrl(canonicalUrl);

  if (envSiteUrl !== undefined && envSiteUrl !== "") {
    const validatedEnv = assertValidProductionUrl(envSiteUrl);
    if (validatedEnv !== validatedCanonical) {
      throw new Error(
        `NEXT_PUBLIC_SITE_URL ("${validatedEnv}") must exactly match the canonical production URL ("${validatedCanonical}").`,
      );
    }
  }

  return validatedCanonical;
}

/** Ensures required SEO identity fields are present (fail-fast for builds). */
export function assertRequiredSiteConfig(
  config: Pick<
    SiteConfig,
    | "siteName"
    | "siteNameArabic"
    | "shortName"
    | "productionUrl"
    | "defaultTitle"
    | "titleTemplate"
    | "defaultDescription"
    | "locale"
    | "logo"
    | "favicon"
    | "organizationType"
    | "canonicalHost"
  >,
): void {
  const required: Array<[keyof typeof config, string]> = [
    ["siteName", config.siteName],
    ["siteNameArabic", config.siteNameArabic],
    ["shortName", config.shortName],
    ["productionUrl", config.productionUrl],
    ["defaultTitle", config.defaultTitle],
    ["titleTemplate", config.titleTemplate],
    ["defaultDescription", config.defaultDescription],
    ["locale", config.locale],
    ["logo", config.logo],
    ["favicon", config.favicon],
    ["organizationType", config.organizationType],
    ["canonicalHost", config.canonicalHost],
  ];

  for (const [key, value] of required) {
    if (typeof value !== "string" || value.trim() === "") {
      throw new Error(
        `Missing required production SEO configuration: siteConfig.${String(key)}.`,
      );
    }
  }

  assertValidProductionUrl(config.productionUrl);
}

const LOGO_PATH = "/13-02.png";
const FAVICON_PATH = "/favi.png";

const SITE_IDENTITY = {
  siteName: "Husni Academy",
  siteNameArabic: "منصة حسني",
  shortName: "حسني",
  defaultTitle: "منصة حسني | Husni Academy — منصة تعليمية رائدة",
  titleTemplate: "%s | منصة حسني",
  defaultDescription:
    "منصة حسني (Husni Academy) — منصة تعليمية رائدة في السعودية لتطوير مهارات الطلاب عبر دورات متخصصة مع أفضل المدرسين.",
  defaultDescriptionEn:
    "Husni Academy — a leading educational platform in Saudi Arabia for developing students' skills through specialized courses with the best teachers.",
  locale: "ar_SA",
  supportedLocales: ["ar"] as const,
  language: "ar",
  logo: LOGO_PATH,
  favicon: FAVICON_PATH,
  ogImage: LOGO_PATH,
  social: {
    instagram: "https://www.instagram.com/husniacademy/",
  } satisfies SiteSocialProfiles,
  organizationType: "EducationalOrganization" as const,
  contact: {
    email: "info@husniacademy.com",
    phone: "+966503617817",
    addressCountry: "SA",
  } satisfies SiteContact,
  routes: {
    home: "/",
    allCourses: "/all-courses",
    termsAndConditions: "/terms-and-conditions",
  } satisfies SiteRoutes,
  sitelinkTargetDefinitions,
  sitelinkTargets: sitelinkTargetDefinitions.map((t) => t.path),
  packageName: "husni-academy",
  keywords:
    "منصة حسني, Husni Academy, husni academy, تعليم, منصة تعليمية, حسني, طلاب, دورات, تعلم",
  shortDescription: "منصة تعليمية رائدة تهدف إلى تطوير مهارات الطلاب",
  alternateNames: [
    "Husni Academy",
    "husni academy",
    "منصة حسني",
    "حسني",
  ] as const,
};

function buildSiteConfig(): SiteConfig {
  const productionUrl = resolveProductionUrl({
    canonicalUrl: CANONICAL_PRODUCTION_URL,
    envSiteUrl: process.env.NEXT_PUBLIC_SITE_URL,
  });

  const canonicalHost = new URL(productionUrl).host;

  const config: SiteConfig = {
    ...SITE_IDENTITY,
    productionUrl,
    canonicalHost,
  };

  assertRequiredSiteConfig(config);
  return config;
}

export const siteConfig: SiteConfig = buildSiteConfig();

/** Absolute URL helper — always uses the validated production origin. */
export function absoluteUrl(path = "/"): string {
  const normalized =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.productionUrl}${normalized}`;
}

/**
 * Absolute URL that always ends with `/` for the homepage document.
 * Use for homepage canonical / og:url so crawlers see
 * `https://www.husniacademy.com/` (not apex, not relative-only).
 */
export function absoluteUrlWithTrailingSlash(path = "/"): string {
  if (path === "/" || path === "") {
    return `${siteConfig.productionUrl}/`;
  }
  return absoluteUrl(path);
}

/** Homepage self-canonical — always `https://www.husniacademy.com/`. */
export function homepageCanonicalUrl(): string {
  return absoluteUrlWithTrailingSlash("/");
}

export function socialProfileUrls(
  social: SiteSocialProfiles = siteConfig.social,
): string[] {
  return Object.values(social).filter(
    (value): value is string => typeof value === "string" && value.length > 0,
  );
}
