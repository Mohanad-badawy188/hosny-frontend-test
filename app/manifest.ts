import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.siteNameArabic,
    short_name: siteConfig.shortName,
    description: siteConfig.defaultDescription,
    start_url: siteConfig.routes.home,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#6f2c6f",
    lang: siteConfig.language,
    dir: "rtl",
    icons: [
      {
        src: siteConfig.favicon,
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
      {
        src: siteConfig.logo,
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
