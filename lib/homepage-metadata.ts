import type { Metadata } from "next";
import { homepageCanonicalUrl, siteConfig } from "@/lib/site-config";
import { indexableRobots } from "@/lib/robots-metadata";

const homepageUrl = homepageCanonicalUrl();

/** Homepage route Metadata API fields — imported by `app/page.tsx` and identity tests. */
export const homepageMetadata: Metadata = {
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  keywords: siteConfig.keywords,
  robots: indexableRobots,
  alternates: {
    canonical: homepageUrl,
  },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: homepageUrl,
    siteName: siteConfig.siteNameArabic,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.siteNameArabic} - ${siteConfig.siteName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [siteConfig.ogImage],
  },
};
