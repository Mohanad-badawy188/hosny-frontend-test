import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTeacherProfile } from "@/server-actions/teacher";
import {
  buildTeacherNotFoundMetadata,
  buildTeacherProfileMetadata,
} from "@/lib/page-metadata";
import TeacherProfilePageClient from "./teacher-profile-page-client";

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
    const profile = await getTeacherProfile(params.id);
    const path = `/teacher-profile/${params.id}`;
    return buildTeacherProfileMetadata(profile.teacher, path);
  } catch (error) {
    if (isNotFoundError(error)) {
      return buildTeacherNotFoundMetadata();
    }
    return { title: "ملف المعلم", robots: { index: false, follow: false } };
  }
}

export default async function TeacherProfilePage({ params }: Props) {
  try {
    await getTeacherProfile(params.id);
  } catch (error) {
    if (isNotFoundError(error)) {
      notFound();
    }
  }

  return <TeacherProfilePageClient />;
}
