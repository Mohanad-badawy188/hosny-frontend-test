import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { buildPublicPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = buildPublicPageMetadata({
  title: "الشروط والأحكام",
  description: `الشروط والأحكام الخاصة بـ ${siteConfig.siteNameArabic} (${siteConfig.siteName}).`,
  path: siteConfig.routes.termsAndConditions,
});

export default function TermsAndConditionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
