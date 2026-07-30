import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourse } from "@/server-actions/course";
import { coursePublicPath } from "@/lib/course-url";
import {
  buildCourseNotFoundMetadata,
  buildCoursePageMetadata,
} from "@/lib/page-metadata";
import CoursePageClient from "./course-page-client";

type Props = {
  params: { id: string };
};

function isNotFoundError(error: unknown): boolean {
  const status = (error as { status?: number })?.status;
  if (status === 404) return true;
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  return (
    message.includes("not found") ||
    message.includes("404") ||
    message.includes("غير موجود")
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const course = await getCourse(params.id);
    const path = coursePublicPath(course);
    return buildCoursePageMetadata(course, path);
  } catch (error) {
    if (isNotFoundError(error)) {
      return buildCourseNotFoundMetadata();
    }
    return { title: "الدورة", robots: { index: false, follow: false } };
  }
}

export default async function CoursePage({ params }: Props) {
  try {
    await getCourse(params.id);
  } catch (error) {
    if (isNotFoundError(error)) {
      notFound();
    }
  }

  return <CoursePageClient />;
}
