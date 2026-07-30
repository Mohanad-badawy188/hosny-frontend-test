import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { indexableRobots, noIndexRobots } from "@/lib/robots-metadata";

export type PublicPageMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Open Graph type; defaults to website. */
  openGraphType?: "website" | "profile";
  image?: {
    url: string;
    alt: string;
    width?: number;
    height?: number;
  };
};

/**
 * Builds Metadata for a public indexable page.
 * Canonical / OG URLs are relative paths; `metadataBase` resolves them to www.
 */
export function buildPublicPageMetadata(
  input: PublicPageMetadataInput,
): Metadata {
  const { title, description, path, openGraphType = "website", image } = input;
  const ogTitle = title.includes("|")
    ? title
    : `${title} | ${siteConfig.siteNameArabic}`;

  return {
    title,
    description,
    robots: indexableRobots,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: siteConfig.siteNameArabic,
      locale: siteConfig.locale,
      type: openGraphType,
      ...(image
        ? {
            images: [
              {
                url: image.url,
                alt: image.alt,
                ...(image.width != null ? { width: image.width } : {}),
                ...(image.height != null ? { height: image.height } : {}),
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}

export type CourseMetadataSource = {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  slug?: string | null;
  id?: string;
  thumbnail?: string | null;
  image?: string | null;
};

export function buildCoursePageMetadata(
  course: CourseMetadataSource,
  path: string,
): Metadata {
  const description =
    course.subtitle?.trim() ||
    course.description?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    siteConfig.defaultDescription;
  const imageUrl = course.thumbnail || course.image;

  return buildPublicPageMetadata({
    title: course.title,
    description,
    path,
    ...(imageUrl
      ? {
          image: {
            url: imageUrl,
            alt: course.title,
          },
        }
      : {}),
  });
}

export function buildCourseNotFoundMetadata(): Metadata {
  return {
    title: "الدورة غير موجودة",
    robots: noIndexRobots,
  };
}

export type TeacherMetadataSource = {
  firstName: string;
  lastName: string;
  bio?: string | null;
  profileImage?: string | null;
};

export function buildTeacherProfileMetadata(
  teacher: TeacherMetadataSource,
  path: string,
): Metadata {
  const name = `${teacher.firstName} ${teacher.lastName}`.trim();
  const title = name || "ملف المعلم";
  const description =
    teacher.bio?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    `الملف الشخصي للمعلم ${name} على ${siteConfig.siteNameArabic}.`;

  return buildPublicPageMetadata({
    title,
    description,
    path,
    openGraphType: "profile",
    ...(teacher.profileImage
      ? {
          image: {
            url: teacher.profileImage,
            alt: name,
          },
        }
      : {}),
  });
}

export function buildTeacherNotFoundMetadata(): Metadata {
  return {
    title: "المعلم غير موجود",
    robots: noIndexRobots,
  };
}

/** Resolve a metadata path or absolute URL to the production origin. */
export function resolveMetadataUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  return absoluteUrl(pathOrUrl);
}
