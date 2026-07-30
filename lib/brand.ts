/**
 * Backward-compatible brand facade over the central site SEO config.
 * Prefer `@/lib/site-config` for new code; existing imports from here keep working.
 */

import {
  absoluteUrl,
  siteConfig,
  type SiteConfig,
} from "@/lib/site-config";

export { absoluteUrl, siteConfig };
export type { SiteConfig };

/** @deprecated Prefer `siteConfig` field names; kept for existing SEO consumers. */
export const brand = {
  ...siteConfig,
  /** @deprecated Use `siteConfig.siteNameArabic` */
  nameAr: siteConfig.siteNameArabic,
  /** @deprecated Use `siteConfig.siteName` */
  nameEn: siteConfig.siteName,
  /** @deprecated Use `siteConfig.productionUrl` */
  canonicalOrigin: siteConfig.productionUrl,
  /** @deprecated Use `siteConfig.logo` */
  logoPath: siteConfig.logo,
  /** @deprecated Use `siteConfig.social.instagram` */
  instagramUrl: siteConfig.social.instagram,
  /** @deprecated Use `siteConfig.contact.email` */
  email: siteConfig.contact.email,
  /** @deprecated Use `siteConfig.contact.phone` */
  phone: siteConfig.contact.phone,
} as const;

export type Brand = typeof brand;
