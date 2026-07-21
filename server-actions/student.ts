"use server";

import { api } from "@/lib/api";
import {
  parseColorKey,
  parseIconKey,
} from "@/lib/notification-appearance";
import { Category, EnrolledCourse as EnrolledCourseType } from "@/types/course";
import type { StudentNotification } from "@/types/notification";

export type { StudentNotification } from "@/types/notification";

// Types for student statistics
export interface StudentStats {
  enrolledCoursesCount: number;
  totalHoursCompleted: number;
  coursesInProgress: number;
  completedCourses: number;
  totalLessonsCompleted: number;
}

// Types for enrolled courses
export interface EnrolledCourse {
  id: string;
  enrolledAt: string;
  courseId: string;
  progress: number;
  course: {
    id: string;
    title: string;
    description: string;
    thumbnail?: string;
    categories: string[];
    level: string;
    totalLessons: number;
    totalDuration: number;
    totalCompletedLessons: number;
    totalHours: number;
    teacher: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
    };
    modules: {
      id: string;
      title: string;
      description: string;
      order: number;
      lessons: {
        id: string;
        title: string;
        duration: number;
      }[];
    }[];
    _count: {
      modules: number;
      ratings: number;
    };
  };
}

export interface EnrolledCoursesResponse {
  enrollments: EnrolledCourse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

export interface EnrolledCoursesParams {
  search?: string;
  category?: string;
  sortBy?: "enrolledAt" | "title" | "progress";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface RecommendedCoursesParams {
  search?: string;
  categories?: string[];
  level?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?:
    | "title"
    | "rating"
    | "price"
    | "createdAt"
    | "duration"
    | "enrollmentCount";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
  minRating?: number;
  excludeEnrolled?: boolean;
}

export interface RecommendedCourse {
  id: string;
  slug?: string;
  title: string;
  description: string;
  thumbnail?: string;
  categories: Category[];
  level: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  totalLessons: number;
  totalDuration: number;
  createdAt: string;
  teacher: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  _count: {
    modules: number;
    ratings: number;
    enrollments: number;
  };
}

export interface RecommendedCoursesResponse {
  courses: RecommendedCourse[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

/**
 * Get student statistics
 * Returns comprehensive statistics about the student's learning progress
 */
export async function getStudentStats(): Promise<StudentStats> {
  try {
    const stats = await api.get<StudentStats>("/student/stats");
    return stats;
  } catch (error: any) {
    console.error("Error fetching student stats:", error);
    throw new Error(error.message || "Failed to fetch student statistics");
  }
}

/**
 * Get enrolled courses with pagination, search, and filtering
 */
export async function getEnrolledCourses(
  params: EnrolledCoursesParams = {}
): Promise<EnrolledCoursesResponse> {
  try {
    const {
      search,
      category,
      sortBy,
      sortOrder,
      page = 1,
      limit = 10,
    } = params;

    // Validate parameters
    const validSortFields = ["enrolledAt", "title", "progress"] as const;
    const validSortOrders = ["asc", "desc"] as const;

    if (sortBy && !validSortFields.includes(sortBy)) {
      throw new Error(
        "Invalid sortBy parameter. Must be one of: enrolledAt, title, progress"
      );
    }

    if (sortOrder && !validSortOrders.includes(sortOrder)) {
      throw new Error("Invalid sortOrder parameter. Must be one of: asc, desc");
    }

    if (limit < 1 || limit > 100) {
      throw new Error("Invalid limit parameter. Must be between 1 and 100");
    }

    if (page < 1) {
      throw new Error("Invalid page parameter. Must be a positive integer");
    }

    // Build query string
    const queryParams = new URLSearchParams();
    if (search) queryParams.append("search", search);
    if (category) queryParams.append("category", category);
    if (sortBy) queryParams.append("sortBy", sortBy);
    if (sortOrder) queryParams.append("sortOrder", sortOrder);
    queryParams.append("page", page.toString());
    queryParams.append("limit", limit.toString());

    const queryString = queryParams.toString();
    const endpoint = `/student/enrolled-courses${
      queryString ? `?${queryString}` : ""
    }`;

    const enrolledCourses = await api.get<EnrolledCoursesResponse>(endpoint);
    return enrolledCourses;
  } catch (error: any) {
    console.error("Error fetching enrolled courses:", error);
    throw new Error(error.message || "Failed to fetch enrolled courses");
  }
}

/**
 * Get a single enrolled course by ID
 */
export async function getEnrolledCourse(
  courseId: string
): Promise<EnrolledCourseType> {
  try {
    const course = await api.get<EnrolledCourseType>(
      `/student/courses/${courseId}`
    );
    return course;
  } catch (error: any) {
    console.error("Error fetching enrolled course:", error);
    throw new Error(error.message || "Failed to fetch enrolled course");
  }
}
export async function getRecommendedCourses(
  params: RecommendedCoursesParams = {}
): Promise<RecommendedCoursesResponse> {
  try {
    const {
      search,
      categories,
      level,
      minPrice,
      maxPrice,
      sortBy = "rating",
      sortOrder = "desc",
      page = 1,
      limit = 10,
      minRating,
      excludeEnrolled = true,
    } = params;
    console.log(params);
    // Validate parameters
    const validSortFields = [
      "title",
      "rating",
      "price",
      "createdAt",
      "duration",
      "enrollmentCount",
    ] as const;
    const validSortOrders = ["asc", "desc"] as const;

    if (sortBy && !validSortFields.includes(sortBy)) {
      throw new Error(
        "Invalid sortBy parameter. Must be one of: title, rating, price, createdAt, duration, enrollmentCount"
      );
    }

    if (sortOrder && !validSortOrders.includes(sortOrder)) {
      throw new Error("Invalid sortOrder parameter. Must be one of: asc, desc");
    }

    if (limit < 1 || limit > 100) {
      throw new Error("Invalid limit parameter. Must be between 1 and 100");
    }

    if (page < 1) {
      throw new Error("Invalid page parameter. Must be a positive integer");
    }

    if (minPrice !== undefined && minPrice < 0) {
      throw new Error("Invalid minPrice parameter. Must be non-negative");
    }

    if (maxPrice !== undefined && maxPrice < 0) {
      throw new Error("Invalid maxPrice parameter. Must be non-negative");
    }

    if (minRating !== undefined && (minRating < 0 || minRating > 5)) {
      throw new Error("Invalid minRating parameter. Must be between 0 and 5");
    }

    // Build query string
    const queryParams = new URLSearchParams();
    if (search) queryParams.append("search", search);
    if (categories && categories.length > 0) {
      queryParams.append("categories", categories.join(","));
    }
    if (level) queryParams.append("level", level);
    if (minPrice !== undefined)
      queryParams.append("minPrice", minPrice.toString());
    if (maxPrice !== undefined)
      queryParams.append("maxPrice", maxPrice.toString());
    if (sortBy) queryParams.append("sortBy", sortBy);
    if (sortOrder) queryParams.append("sortOrder", sortOrder);
    queryParams.append("page", page.toString());
    queryParams.append("limit", limit.toString());
    if (minRating !== undefined)
      queryParams.append("minRating", minRating.toString());
    queryParams.append("excludeEnrolled", excludeEnrolled.toString());

    const queryString = queryParams.toString();
    const endpoint = `/student/recommended-courses${
      queryString ? `?${queryString}` : ""
    }`;

    const recommendedCourses = await api.get<RecommendedCoursesResponse>(
      endpoint
    );
    return recommendedCourses;
  } catch (error: any) {
    console.error("Error fetching recommended courses:", error);
    throw new Error(error.message || "Failed to fetch recommended courses");
  }
}

/**
 * Update course progress
 */
export async function updateCourseProgress(
  enrollmentId: string,
  progress: number
): Promise<void> {
  try {
    if (progress < 0 || progress > 100) {
      throw new Error("Progress must be between 0 and 100");
    }

    await api.put(`/student/enrolled-courses/${enrollmentId}/progress`, {
      progress,
    });
  } catch (error: any) {
    console.error("Error updating course progress:", error);
    throw new Error(error.message || "Failed to update course progress");
  }
}
export async function getVideoUrl(lessonId: string): Promise<{
  videoUrl: string;
}> {
  const response = await api.get<{ videoUrl: string }>(
    `/student/lessons/${lessonId}/video`
  );
  return response;
}

export async function getQuiz(lessonId: string): Promise<any> {
  const response = await api.get<any>(`/student/lessons/${lessonId}/quiz`);
  return response;
}

/**
 * Update lesson progress
 * Updates the progress for a specific lesson. Progress is a percentage (0-100)
 * and lessons are marked as completed when progress reaches 80% or higher.
 */
export async function updateLessonProgress(
  lessonId: string,
  progress: number
): Promise<EnrolledCourseType> {
  try {
    if (progress < 0 || progress > 100) {
      throw new Error("Progress must be between 0 and 100");
    }

    const response = await api.put(`/student/lessons/${lessonId}/progress`, {
      progress,
    });
    return response;
  } catch (error: any) {
    console.error("Error updating lesson progress:", error);
    throw new Error(error.message || "Failed to update lesson progress");
  }
}

export async function getAttachmentUrl(lessonId: string): Promise<{
  attachmentUrl: string;
  attachmentType?: string;
  attachmentSize?: number;
}> {
  try {
    const response = await api.get(`/student/lessons/${lessonId}/attachment`);
    return response;
  } catch (error: any) {
    console.error("Error fetching attachment URL:", error);
    throw new Error(error.message || "Failed to fetch attachment URL");
  }
}

// University and Field Types
export interface Field {
  id: string;
  name: string;
}

export interface University {
  id: string;
  name: string;
  image?: string | null;
  fields: Field[];
}

export interface UniversitiesResponse {
  universities: University[];
  total: number;
}

export interface UpdateStudentProfileDto {
  gender?: "MALE" | "FEMALE" | "OTHER" | null;
  universityId?: string | null;
  fieldId?: string | null;
}

export interface UpdatedUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  profileImage?: string | null;
  bio?: string | null;
  gender?: "MALE" | "FEMALE" | "OTHER" | null;
  universityId?: string | null;
  fieldId?: string | null;
  university?: {
    id: string;
    name: string;
    image?: string | null;
  } | null;
  field?: {
    id: string;
    name: string;
    universityId: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateStudentProfileResponse {
  message: string;
  user: UpdatedUser;
}

/**
 * Get all universities with their fields
 * Used for populating university and field selection dropdowns
 */
export async function getUniversities(): Promise<UniversitiesResponse> {
  try {
    const response = await api.get<UniversitiesResponse>(
      "/student/universities"
    );
    return response;
  } catch (error: any) {
    console.error("Error fetching universities:", error);
    throw new Error(error.message || "Failed to fetch universities");
  }
}

/**
 * Update student profile information
 * Updates gender, university, and/or field
 */
export async function updateStudentProfile(
  data: UpdateStudentProfileDto
): Promise<UpdateStudentProfileResponse> {
  try {
    const response = await api.put<UpdateStudentProfileResponse>(
      "/student/profile",
      data
    );
    return response;
  } catch (error: any) {
    console.error("Error updating student profile:", error);
    throw new Error(error.message || "Failed to update student profile");
  }
}

function normalizeStudentNotification(raw: unknown): StudentNotification {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid notification payload");
  }
  const r = raw as Record<string, unknown>;

  const scheduledRaw = r.scheduledDate ?? r.scheduled_date;
  const scheduledDate =
    typeof scheduledRaw === "string" && scheduledRaw.trim()
      ? scheduledRaw.trim().slice(0, 10)
      : null;

  const readRaw = r.readAt ?? r.read_at;
  const readAt =
    readRaw === null
      ? null
      : typeof readRaw === "string"
        ? readRaw
        : undefined;

  const courseRaw = r.course;
  let course: StudentNotification["course"];
  if (courseRaw && typeof courseRaw === "object") {
    const c = courseRaw as Record<string, unknown>;
    if (typeof c.id === "string" && typeof c.title === "string") {
      course = { id: c.id, title: c.title };
    }
  }

  return {
    id: String(r.id ?? ""),
    courseId: String(r.courseId ?? r.course_id ?? ""),
    header: typeof r.header === "string" ? r.header : "",
    description: typeof r.description === "string" ? r.description : "",
    createdAt: String(r.createdAt ?? r.created_at ?? ""),
    updatedAt: String(r.updatedAt ?? r.updated_at ?? ""),
    scheduledDate,
    colorKey: parseColorKey(r.colorKey ?? r.color_key) ?? undefined,
    iconKey: parseIconKey(r.iconKey ?? r.icon_key) ?? undefined,
    course,
    readAt,
  };
}

function normalizeStudentNotificationsList(raw: unknown): StudentNotification[] {
  let list: unknown[] = [];
  if (Array.isArray(raw)) {
    list = raw;
  } else if (raw && typeof raw === "object") {
    const o = raw as Record<string, unknown>;
    if (Array.isArray(o.notifications)) list = o.notifications as unknown[];
    else if (Array.isArray(o.data)) list = o.data as unknown[];
  }
  return list.map((item) => normalizeStudentNotification(item));
}

/** Result returned to the client (avoids Next.js stripping thrown messages in production). */
export type TelegramInviteResult =
  | {
      ok: true;
      inviteLink: string;
      isUsed: boolean;
      courseTitle: string;
    }
  | { ok: false; message: string };

function telegramInviteErrorMessage(error: unknown): string {
  const fallback = "فشل في الحصول على رابط التليجرام";
  if (error instanceof Error && error.message?.trim()) {
    return error.message;
  }
  if (error && typeof error === "object") {
    const e = error as Record<string, unknown>;
    const data =
      (e.data as Record<string, unknown> | undefined) ??
      ((e.response as { data?: Record<string, unknown> } | undefined)?.data as
        | Record<string, unknown>
        | undefined);
    if (data) {
      const m = data.message;
      if (typeof m === "string" && m.trim()) return m;
      if (Array.isArray(m) && m.length > 0 && typeof m[0] === "string") {
        return m[0];
      }
    }
  }
  return fallback;
}

/**
 * Get a single-use Telegram invite link for a course the student is enrolled in.
 */
export async function getTelegramInvite(
  courseId: string
): Promise<TelegramInviteResult> {
  try {
    const response = await api.get(
      `/student/courses/${courseId}/telegram-invite`
    );
    const inviteLink =
      response?.inviteLink ??
      (typeof response?.invite_link === "string" ? response.invite_link : null);
    if (!inviteLink || typeof inviteLink !== "string") {
      return {
        ok: false,
        message:
          "تعذر الحصول على رابط الدعوة من الخادم. إذا تكرر ذلك، تواصل مع الدعم.",
      };
    }
    return {
      ok: true,
      inviteLink,
      isUsed: Boolean(response?.isUsed),
      courseTitle: typeof response?.courseTitle === "string" ? response.courseTitle : "",
    };
  } catch (error: unknown) {
    console.error("Error fetching Telegram invite:", error);
    return { ok: false, message: telegramInviteErrorMessage(error) };
  }
}

/**
 * Get student notifications
 * Returns all notifications for the authenticated student
 */
export async function getStudentNotifications(): Promise<
  StudentNotification[]
> {
  try {
    const response = await api.get("/student/notifications");
    console.log("response", response);
    return normalizeStudentNotificationsList(response);
  } catch (error: any) {
    console.error("Error fetching student notifications:", error);
    throw new Error(error.message || "Failed to fetch student notifications");
  }
}

/**
 * Mark a notification as read for the current student (idempotent).
 */
export async function markStudentNotificationRead(
  notificationId: string
): Promise<StudentNotification> {
  try {
    const response = await api.put(
      `/student/notifications/${notificationId}/read`,
      {}
    );
    const rawPayload =
      response &&
      typeof response === "object" &&
      "notification" in response &&
      (response as Record<string, unknown>).notification
        ? (response as Record<string, unknown>).notification
        : response;
    const merged =
      rawPayload && typeof rawPayload === "object"
        ? {
            ...(rawPayload as Record<string, unknown>),
            id:
              (rawPayload as Record<string, unknown>).id ?? notificationId,
          }
        : { id: notificationId, readAt: new Date().toISOString() };
    return normalizeStudentNotification(merged);
  } catch (error: any) {
    console.error("Error marking notification read:", error);
    throw new Error(error.message || "Failed to mark notification as read");
  }
}
