import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { buildPublicPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = buildPublicPageMetadata({
  title: "جميع المواد",
  description: `تصفح جميع الدورات والمواد التعليمية على ${siteConfig.siteNameArabic} (${siteConfig.siteName}).`,
  path: siteConfig.routes.allCourses,
});

export default function AllCoursesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
