"use server";

import { api } from "@/lib/api";
import {
  CourseSuggestionDto,
  CourseSuggestionResponse,
} from "@/types/course-suggestion";

const MAX_FIELD_LENGTH = 200;
const RATE_LIMIT_MESSAGE = "عدد كبير من الطلبات، حاول مرة أخرى بعد قليل";

export type SubmitCourseSuggestionResult =
  | { success: true; id: string; message: string }
  | { success: false; error: string; status?: number };

/**
 * Submit a course suggestion (public endpoint).
 * If the user is authenticated, the Bearer token is attached automatically by
 * the shared api helper, so the backend can associate the suggestion with them.
 */
export async function submitCourseSuggestion(
  data: CourseSuggestionDto
): Promise<SubmitCourseSuggestionResult> {
  const courseName = data.courseName?.trim();
  const university = data.university?.trim();
  const studentName = data.studentName?.trim();
  const studentNumber = data.studentNumber?.trim();
  const courseCode = data.courseCode?.trim();

  if (!courseName || !university || !studentName || !studentNumber || !courseCode) {
    return {
      success: false,
      error: "يرجى إدخال جميع الحقول المطلوبة",
      status: 400,
    };
  }

  if (
    courseName.length > MAX_FIELD_LENGTH ||
    university.length > MAX_FIELD_LENGTH ||
    studentName.length > MAX_FIELD_LENGTH ||
    studentNumber.length > MAX_FIELD_LENGTH ||
    courseCode.length > MAX_FIELD_LENGTH
  ) {
    return {
      success: false,
      error: `يجب ألا يتجاوز كل حقل ${MAX_FIELD_LENGTH} حرفاً`,
      status: 400,
    };
  }

  try {
    const response = await api.post<CourseSuggestionResponse>(
      "/courses/suggestions",
      { courseName, university, studentName, studentNumber, courseCode }
    );

    return {
      success: true,
      id: response.id,
      message: response.message || "تم إرسال اقتراحك بنجاح",
    };
  } catch (error) {
    const status = (error as { status?: number })?.status;
    const serverMessage =
      error instanceof Error && error.message?.trim() ? error.message : undefined;

    if (status === 429) {
      return {
        success: false,
        error: serverMessage || RATE_LIMIT_MESSAGE,
        status,
      };
    }

    return {
      success: false,
      error: serverMessage || "حدث خطأ أثناء إرسال الاقتراح",
      status,
    };
  }
}
