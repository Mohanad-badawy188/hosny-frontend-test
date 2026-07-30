import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

/** Root layout Metadata API fields — imported by `app/layout.tsx` and identity tests. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteConfig.productionUrl),
  applicationName: siteConfig.siteNameArabic,
  title: {
    default: siteConfig.defaultTitle,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.defaultDescription,
  authors: [{ name: siteConfig.siteNameArabic }],
  creator: siteConfig.siteNameArabic,
  publisher: siteConfig.siteNameArabic,
  generator: "Gadaou.AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Match production baseline icon paths (all /13-02.png) — do not swap favicon assets.
  icons: {
    icon: siteConfig.logo,
    shortcut: siteConfig.logo,
    apple: siteConfig.logo,
  },
};
