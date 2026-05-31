import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/teacher/", "/student/", "/demo"],
    },
    sitemap: "https://husniacademy.com/sitemap.xml",
  };
}
