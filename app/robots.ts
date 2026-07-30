import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/** Public crawler policy — private data also protected by auth + noindex layouts. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin/",
        "/teacher/",
        "/student/",
        "/demo",
        "/login",
        "/signup",
        "/cart",
        "/payment",
      ],
    },
    sitemap: `${siteConfig.productionUrl}/sitemap.xml`,
  };
}
