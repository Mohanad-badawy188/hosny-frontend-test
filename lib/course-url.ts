import type { Course } from "@/types/course";

export const COURSE_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Returned (instead of thrown) when the API rejects a duplicate slug with 409.
 * Errors thrown from server actions are redacted in production, so the conflict
 * is surfaced as data the client can reliably branch on.
 */
export interface CourseSlugConflict {
  success: false;
  status: 409;
  message: string;
}

export function isCourseSlugConflict(
  value: Course | CourseSlugConflict
): value is CourseSlugConflict {
  return (value as CourseSlugConflict)?.success === false;
}

export const COURSE_SLUG_MAX_LENGTH = 120;

/** Build the public course detail path. Uses slug, falling back to id for legacy data. */
export function coursePublicPath(course: {
  slug?: string | null;
  id?: string;
}): string {
  const param = course.slug || course.id || "";
  return `/course/${param}`;
}

/** Internal APIs (cart, enroll, checkout, player) always use the UUID id. */
export function courseApiId(course: { id: string }): string {
  return course.id;
}

/**
 * Derive a draft kebab-case slug from a title. Only Latin letters/numbers are
 * kept, so an Arabic-only title yields "" (teacher must type a Latin slug).
 */
export function suggestSlugFromTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, COURSE_SLUG_MAX_LENGTH)
    .replace(/-+$/g, "");
}

export function isUuidLike(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value
  );
}
