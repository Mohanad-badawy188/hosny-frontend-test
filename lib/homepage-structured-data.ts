import {
  absoluteUrl,
  homepageCanonicalUrl,
  siteConfig,
  socialProfileUrls,
} from "@/lib/site-config";

export type HomepageStructuredData = {
  "@context": "https://schema.org";
  "@graph": Array<Record<string, unknown>>;
};

/**
 * Builds homepage-only WebSite + EducationalOrganization JSON-LD.
 * Pure function — safe to unit-test without mounting React.
 */
export function buildHomepageStructuredData(): HomepageStructuredData {
  const homeUrl = homepageCanonicalUrl();
  const orgId = `${siteConfig.productionUrl}/#organization`;
  const websiteId = `${siteConfig.productionUrl}/#website`;
  const sameAs = socialProfileUrls();
  const alternateNames = [...siteConfig.alternateNames];

  const organization: Record<string, unknown> = {
    "@type": siteConfig.organizationType,
    "@id": orgId,
    name: siteConfig.siteNameArabic,
    alternateName: alternateNames,
    description: siteConfig.shortDescription,
    url: homeUrl,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.logo),
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: siteConfig.contact.addressCountry,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: siteConfig.contact.phone,
      availableLanguage: "Arabic",
    },
  };

  if (sameAs.length > 0) {
    organization.sameAs = sameAs;
  }

  const website: Record<string, unknown> = {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.siteNameArabic,
    alternateName: alternateNames,
    url: homeUrl,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": orgId,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };
}

/** JSON string for `<script type="application/ld+json">` — no untrusted interpolation. */
export function homepageStructuredDataJson(): string {
  return JSON.stringify(buildHomepageStructuredData());
}
