"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { Course, Lesson } from "@/types/course";
import { Module } from "@/types/course";
import {
  isCourseSlugConflict,
  type CourseSlugConflict,
} from "@/lib/course-url";
import { redirect } from "next/navigation";
import { tryRefreshSession } from "@/lib/api";
import { clearAuthSessionCookies } from "@/lib/auth-session";
import { Voucher, CreateVoucherData, UpdateVoucherData } from "@/types/voucher";
import {
  parseColorKey,
  parseIconKey,
} from "@/lib/notification-appearance";
import {
  Notification,
  CreateNotificationData,
  UpdateNotificationData,
} from "@/types/notification";
import { validateOwnedVideoLessonDeletion } from "@/lib/teacher-lesson-deletion";

function normalizeTeacherNotification(raw: unknown): Notification {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid notification payload");
  }
  const r = raw as Record<string, unknown>;
  const sched = r.scheduledDate ?? r.scheduled_date;
  const scheduledDate =
    typeof sched === "string" && sched.trim() ? sched.trim().slice(0, 10) : null;

  const courseRaw = r.course;
  let course: Notification["course"];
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
    colorKey: parseColorKey(r.colorKey ?? r.color_key) ?? null,
    iconKey: parseIconKey(r.iconKey ?? r.icon_key) ?? null,
    course,
  };
}

export interface DashboardStats {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  totalStudents: number;
  totalRevenue: number;
  averageRating: number;
  totalEnrollments: number;
}

export interface CreateCourseData {
  level: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  categories: string[];
  status?: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW";
  language?: string;
  requirements?: string[];
  learningPoints?: string[];
  targetAudience?: string[];
  discountPercentage?: number;
  thumbnail?: string; // URL string, not File
  introVideo?: string; // S3 key for intro video
  introVideoDuration?: number; // Duration in minutes
  faqs?: Array<{ question: string; answer: string }>;
  universityId?: string | null;
  fieldId?: string | null;
  enrollmentDurationDays?: number | null;
}

function toCourseSlugConflict(error: unknown): CourseSlugConflict | null {
  const status = (error as { status?: number })?.status;
  if (status !== 409) return null;
  return {
    success: false,
    status: 409,
    message:
      (error as Error)?.message ||
      "A course with this slug already exists. Please choose a different slug.",
  };
}

export interface UpdateCourseData {
  level?: string;
  title?: string;
  slug?: string;
  description?: string;
  price?: number;
  categories?: string[];
  status?: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW";
  language?: string;
  requirements?: string[];
  learningPoints?: string[];
  targetAudience?: string[];
  discountPercentage?: number;
  thumbnail?: string; // URL string, not File
  introVideo?: string; // S3 key for intro video
  introVideoDuration?: number; // Duration in minutes
  faqs?: Array<{ question: string; answer: string }>;
  universityId?: string | null;
  fieldId?: string | null;
  enrollmentDurationDays?: number | null;
}

// University and Field types for teacher
export interface TeacherField {
  id: string;
  name: string;
}

export interface TeacherUniversity {
  id: string;
  name: string;
  image?: string | null;
  fields: TeacherField[];
}

export interface TeacherUniversitiesResponse {
  universities: TeacherUniversity[];
  total: number;
}

export interface CreateModuleData {
  title: string;
  description: string;
  order: number;
}

export interface UpdateModuleData {
  title?: string;
  description?: string;
  order?: number;
}

export interface CreateLessonData {
  title: string;
  description: string;
  order: number;
  duration: number;
  video?: File;
}

export interface CreateQuizLessonData {
  title: string;
  description: string;
  type: "QUIZ";
  isPreview: boolean;
  order: string;
  duration: number;
  quiz: {
    title: string;
    description: string;
    timeLimit?: number;
    passingScore?: number;
    allowRetakes: boolean;
    maxAttempts?: number;
    shuffleQuestions: boolean;
    shuffleAnswers: boolean;
    showResults: boolean;
    showCorrectAnswers: boolean;
    questions: Array<{
      type: string;
      order: number;
      points: number;
      questionContentType: string;
      questionText?: string;
      questionImage?: string;
      questionAudio?: string;
      questionVideo?: string;
      questionHtml?: string;
      caseSensitive?: boolean;
      exactMatch?: boolean;
      allowMultiple?: boolean;
      scaleMin?: number;
      scaleMax?: number;
      scaleStep?: number;
      minValue?: number;
      maxValue?: number;
      explanation?: string;
      feedback?: string;
      options: Array<{
        order: number;
        optionContentType: string;
        optionText?: string;
        optionImage?: string;
        optionAudio?: string;
        optionVideo?: string;
        isCorrect: boolean;
        feedback?: string;
        matchingPair?: string;
        correctPosition?: number;
        category?: string;
      }>;
    }>;
  };
}

export interface UpdateLessonData {
  title?: string;
  description?: string;
  order?: number;
  duration?: number;
  video?: File;
}

export interface CourseSearchParams {
  search?: string;
  status?: "DRAFT" | "PENDING_REVIEW" | "PUBLISHED" | "ALL";
  category?: string;
  sortBy?: "createdAt" | "title" | "price";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

// Helper function to get auth token
async function getAuthToken(): Promise<string> {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication required");
  }

  return token;
}

// Helper function to make API requests
async function makeRequest(
  endpoint: string,
  options: RequestInit = {},
  canRetry = true
): Promise<any> {
  try {
    const token = await getAuthToken();
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

    const response = await fetch(`${baseUrl}${endpoint}`, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
      credentials: "include",
    });

    if (!response.ok) {
      if (response.status === 401) {
        if (canRetry) {
          const refreshed = await tryRefreshSession();
          if (refreshed) {
            return makeRequest(endpoint, options, false);
          }
        }
        await clearAuthSessionCookies();
        redirect("/login");
      }

      let errorMessage = `HTTP error! status: ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.message || errorMessage;
      } catch (parseError) {
        // If we can't parse the error response, use the default message
        console.error("Failed to parse error response:", parseError);
      }

      const httpError = new Error(errorMessage) as Error & { status?: number };
      httpError.status = response.status;
      throw httpError;
    }

    return response.json();
  } catch (error: any) {
    // Re-throw authentication errors
    if (error.message === "Authentication required") {
      throw error;
    }

    // Handle network errors
    if (error.name === "TypeError" && error.message.includes("fetch")) {
      throw new Error("خطأ في الاتصال بالخادم");
    }

    // Re-throw other errors
    throw error;
  }
}

// Helper function to make multipart requests
async function makeMultipartRequest(
  endpoint: string,
  data: FormData,
  method: string = "POST",
  canRetry = true
): Promise<any> {
  const token = await getAuthToken();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

  const response = await fetch(`${baseUrl}${endpoint}`, {
    method: method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
    credentials: "include",
  });

  if (!response.ok) {
    if (response.status === 401 && canRetry) {
      const refreshed = await tryRefreshSession();
      if (refreshed) {
        return makeMultipartRequest(endpoint, data, method, false);
      }
      await clearAuthSessionCookies();
      redirect("/login");
    }

    const error = await response
      .json()
      .catch(() => ({ message: "Unknown error" }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Thumbnail Management
export async function uploadThumbnail(
  formData: FormData
): Promise<{ thumbnailUrl: string }> {
  const response = await makeMultipartRequest(
    "/teacher/courses/thumbnail",
    formData
  );
  return response;
}

// Course Management
export async function createCourse(
  data: CreateCourseData
): Promise<Course | CourseSlugConflict> {
  try {
    const course = await makeRequest("/teacher/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    revalidatePath("/teacher/dashboard");
    return course;
  } catch (error) {
    const conflict = toCourseSlugConflict(error);
    if (conflict) return conflict;
    throw error;
  }
}

export async function getMyCourses(params: CourseSearchParams = {}): Promise<{
  courses: Course[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}> {
  const searchParams = new URLSearchParams();

  if (params.search) searchParams.append("search", params.search);
  if (params.status && params.status !== "ALL")
    searchParams.append("status", params.status);
  if (params.category) searchParams.append("category", params.category);
  if (params.sortBy) searchParams.append("sortBy", params.sortBy);
  if (params.sortOrder) searchParams.append("sortOrder", params.sortOrder);
  if (params.page) searchParams.append("page", params.page.toString());
  if (params.limit) searchParams.append("limit", params.limit.toString());

  const query = searchParams.toString();
  const endpoint = query ? `/teacher/courses?${query}` : "/teacher/courses";

  const response = await makeRequest(endpoint);
  return response;
}

export async function getCourse(courseId: string): Promise<Course> {
  const course = await makeRequest(`/teacher/courses/${courseId}`);
  return course;
}

// ===== PUBLIC TEACHER PROFILE =====

export interface TeacherProfileResponse {
  teacher: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    profileImage?: string | null;
    bio?: string | null;
    phoneNumber?: string | null;
    createdAt: string;
    university?: {
      id: string;
      name: string;
      image?: string | null;
    } | null;
    field?: {
      id: string;
      name: string;
    } | null;
  };
  courses: Course[];
  totalCourses: number;
}

/**
 * Get teacher profile by ID (public endpoint)
 * This endpoint is accessible without authentication
 */
export async function getTeacherProfile(
  teacherId: string
): Promise<TeacherProfileResponse> {
  try {
    // Use api helper from lib/api.ts for public endpoints
    const { api } = await import("@/lib/api");
    const response = await api.get<TeacherProfileResponse | { data: TeacherProfileResponse }>(
      `/courses/teachers/${teacherId}/profile`
    );
    // Some deployments wrap JSON as { data: { teacher, courses, ... } }
    const payload =
      response &&
      typeof response === "object" &&
      "teacher" in response &&
      (response as TeacherProfileResponse).teacher
        ? (response as TeacherProfileResponse)
        : response &&
            typeof response === "object" &&
            "data" in response &&
            (response as { data: TeacherProfileResponse }).data?.teacher
          ? (response as { data: TeacherProfileResponse }).data
          : (response as TeacherProfileResponse);
    return payload;
  } catch (error: any) {
    console.error("Error fetching teacher profile:", error);
    const err = new Error(
      error?.response?.data?.message ||
        error?.data?.message ||
        error?.message ||
        "Failed to fetch teacher profile"
    ) as Error & { status?: number };
    err.status = error?.status ?? error?.response?.status;
    throw err;
  }
}

export async function updateCourse(
  courseId: string,
  data: UpdateCourseData
): Promise<Course | CourseSlugConflict> {
  try {
    const course = await makeRequest(`/teacher/courses/${courseId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    revalidatePath("/teacher/dashboard");
    revalidatePath(`/teacher/course/${courseId}`);
    return course;
  } catch (error) {
    const conflict = toCourseSlugConflict(error);
    if (conflict) return conflict;
    throw error;
  }
}

export async function deleteCourse(courseId: string): Promise<void> {
  await makeRequest(`/teacher/courses/${courseId}`, { method: "DELETE" });
  revalidatePath("/teacher/dashboard");
}

// Module Management
export async function createModule(
  courseId: string,
  data: CreateModuleData
): Promise<Module> {
  const module = await makeRequest(`/teacher/courses/${courseId}/modules`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  revalidatePath(`/teacher/course/${courseId}`);
  return module;
}

export async function updateModule(
  moduleId: string,
  data: UpdateModuleData
): Promise<Module> {
  const module = await makeRequest(`/teacher/modules/${moduleId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  revalidatePath("/teacher/course/[id]");
  return module;
}

export async function deleteModule(moduleId: string): Promise<void> {
  await makeRequest(`/teacher/modules/${moduleId}`, { method: "DELETE" });
  revalidatePath("/teacher/course/[id]");
}

// Lesson Management
export async function createLesson(
  moduleId: string,
  data: CreateLessonData
): Promise<Lesson> {
  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("description", data.description);
  formData.append("order", data.order.toString());

  if (data.video) {
    formData.append("video", data.video);
  }

  const lesson = await makeMultipartRequest(
    `/teacher/modules/${moduleId}/lessons`,
    formData
  );
  revalidatePath("/teacher/course/[id]");
  return lesson;
}

export async function createQuizLesson(
  moduleId: string,
  data: CreateQuizLessonData
): Promise<Lesson> {
  console.log("Creating quiz lesson using dedicated API endpoint");
  console.dir(data);
  console.log(data.quiz.questions);
  console.log(data.quiz.questions[0].options);

  // Use the dedicated quiz-lessons endpoint instead of generic lessons endpoint
  const lesson = await makeRequest(
    `/teacher/modules/${moduleId}/quiz-lessons`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  revalidatePath("/teacher/course/[id]");
  return lesson;
}

// Generic lesson creation that handles all types
export async function createGenericLesson(
  moduleId: string,
  data: any
): Promise<Lesson> {
  const lesson = await makeRequest(`/teacher/modules/${moduleId}/lessons`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  revalidatePath("/teacher/course/[id]");
  return lesson;
}
export async function updateGenericLesson(
  lessonId: string,
  data: any
): Promise<Lesson> {
  const lesson = await makeRequest(`/teacher/lessons/${lessonId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  revalidatePath("/teacher/course/[id]");
  return lesson;
}

export async function updateLesson(
  lessonId: string,
  data: UpdateLessonData
): Promise<Lesson> {
  const formData = new FormData();

  if (data.title) formData.append("title", data.title);
  if (data.description) formData.append("description", data.description);
  if (data.order !== undefined && data.order !== null) {
    formData.append("order", data.order.toString());
  }
  if (data.duration !== undefined && data.duration !== null) {
    formData.append("duration", data.duration.toString());
  }
  if (data.video) formData.append("video", data.video);

  const lesson = await makeMultipartRequest(
    `/teacher/lessons/${lessonId}`,
    formData,
    "PATCH"
  );
  revalidatePath("/teacher/course/[id]");
  return lesson;
}

export async function deleteLesson(lessonId: string): Promise<void> {
  await makeRequest(`/teacher/lessons/${lessonId}`, { method: "DELETE" });
  revalidatePath("/teacher/course/[id]");
}

export async function deleteVideoLessonFromCourse(
  courseId: string,
  lessonId: string
): Promise<void> {
  const { modules } = await getCourseWithModules(courseId);
  validateOwnedVideoLessonDeletion(modules, lessonId);

  // Prime metadata lookup to fail early when backend cannot access lesson assets.
  // This keeps delete behavior predictable when storage metadata is unavailable.
  await getVideoMetadata(lessonId).catch(() => null);

  await makeRequest(`/teacher/lessons/${lessonId}`, { method: "DELETE" });
  revalidatePath("/teacher/course/[id]");
}

// Video Management
export async function getVideoUrl(lessonId: string): Promise<{
  videoUrl: string;
}> {
  const response = await makeRequest(`/teacher/lessons/${lessonId}/video`);

  // Handle both string and object responses
  if (typeof response === "string") {
    return { videoUrl: response };
  } else if (
    response &&
    typeof response === "object" &&
    "videoUrl" in response
  ) {
    return { videoUrl: response.videoUrl };
  } else {
    throw new Error("Invalid video URL response format");
  }
}

// Attachment Management
export async function getAttachmentUrl(lessonId: string): Promise<{
  attachmentUrl: string;
  attachmentType?: string;
  attachmentSize?: number;
}> {
  const response = await makeRequest(`/teacher/lessons/${lessonId}/attachment`);
  return response;
}

export async function getVideoMetadata(lessonId: string): Promise<any> {
  return makeRequest(`/teacher/lessons/${lessonId}/video/metadata`);
}

// Dashboard & Analytics
export async function getDashboardStats(): Promise<DashboardStats> {
  return makeRequest("/teacher/dashboard/stats");
}

// Universities for course association
export async function getTeacherUniversities(): Promise<TeacherUniversitiesResponse> {
  return makeRequest("/teacher/universities");
}

export async function getCourseRatings(courseId: string): Promise<any> {
  return makeRequest(`/teacher/courses/${courseId}/ratings`);
}

export async function getCourseRatingStats(courseId: string): Promise<any> {
  return makeRequest(`/teacher/courses/${courseId}/rating-stats`);
}

// Course Status Management
export async function submitCourseForReview(courseId: string): Promise<Course> {
  const result = await updateCourse(courseId, { status: "PENDING_REVIEW" });
  if (isCourseSlugConflict(result)) throw new Error(result.message);
  return result;
}

export async function publishCourse(courseId: string): Promise<Course> {
  const result = await updateCourse(courseId, { status: "PUBLISHED" });
  if (isCourseSlugConflict(result)) throw new Error(result.message);
  return result;
}

export async function unpublishCourse(courseId: string): Promise<Course> {
  const result = await updateCourse(courseId, { status: "DRAFT" });
  if (isCourseSlugConflict(result)) throw new Error(result.message);
  return result;
}

// Error handling wrapper
export async function handleApiError<T>(
  apiCall: () => Promise<T>
): Promise<{ data?: T; error?: string }> {
  try {
    const data = await apiCall();
    return { data };
  } catch (error) {
    console.error("API Error:", error);
    return {
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

// Batch operations for better performance
export async function getCourseWithModules(courseId: string): Promise<{
  course: Course;
  modules: Module[];
}> {
  const [course, modules] = await Promise.all([
    getCourse(courseId),
    makeRequest(`/teacher/courses/${courseId}/modules`),
  ]);

  return { course, modules };
}

export async function getModuleWithLessons(moduleId: string): Promise<{
  module: Module;
  lessons: Lesson[];
}> {
  const [module, lessons] = await Promise.all([
    makeRequest(`/teacher/modules/${moduleId}`),
    makeRequest(`/teacher/modules/${moduleId}/lessons`),
  ]);

  return { module, lessons };
}

// Quiz Attempts Management
export interface QuizAttempt {
  id: string;
  attemptNumber: number;
  startedAt: string;
  completedAt?: string;
  score: number;
  totalPoints: number;
  maxPoints: number;
  passed: boolean;
  isCompleted: boolean;
  isSubmitted: boolean;
}

export interface QuizAttemptDetail {
  attempt: QuizAttempt;
  quiz: {
    id: string;
    timeLimit?: number;
    passingScore?: number;
    allowRetakes: boolean;
    maxAttempts?: number;
    showResults: boolean;
    showCorrectAnswers: boolean;
  };
  questions: Array<{
    id: string;
    type: string;
    questionText: string;
    questionImage?: string;
    explanation?: string;
    options: Array<{
      id: string;
      optionText: string;
      isCorrect: boolean;
      feedback?: string;
    }>;
    userAnswer: {
      selectedOptions: string[];
      isCorrect: boolean;
      pointsEarned: number;
    };
  }>;
}

export interface QuizAttemptsList {
  quiz: {
    id: string;
    timeLimit?: number;
    passingScore?: number;
    allowRetakes: boolean;
    maxAttempts?: number;
    showResults: boolean;
    showCorrectAnswers: boolean;
  };
  attempts: QuizAttempt[];
}

export async function getQuizAttempts(
  quizId: string
): Promise<QuizAttemptsList> {
  return makeRequest(`/teacher/quizzes/${quizId}/attempts`);
}

export async function getQuizAttemptDetail(
  quizId: string,
  attemptId: string
): Promise<QuizAttemptDetail> {
  return makeRequest(`/teacher/quizzes/${quizId}/attempts/${attemptId}`);
}

// Quiz Submission
export interface QuizSubmissionData {
  questionId: string;
  selectedOptionIds: string[];
  textAnswer: string;
  booleanAnswer?: boolean;
  numericAnswer?: number;
}

export interface QuizSubmissionResult {
  attempt: QuizAttempt;
  quiz: {
    id: string;
    timeLimit?: number;
    passingScore?: number;
    allowRetakes: boolean;
    maxAttempts?: number;
    showResults: boolean;
    showCorrectAnswers: boolean;
  };
  questions: Array<{
    id: string;
    type: string;
    questionText: string;
    questionImage?: string;
    explanation?: string;
    options: Array<{
      id: string;
      optionText: string;
      isCorrect: boolean;
      feedback?: string;
    }>;
    userAnswer: {
      selectedOptions: string[];
      isCorrect: boolean;
      pointsEarned: number;
    };
  }>;
}

export async function submitQuiz(
  quizId: string,
  submissionData: QuizSubmissionData[]
): Promise<QuizSubmissionResult> {
  return makeRequest(`/teacher/quizzes/${quizId}/submit`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(submissionData),
  });
}

// Student Enrollment
export interface EnrollStudentData {
  email: string;
  courseId: string;
}

export async function enrollStudent(data: EnrollStudentData): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    console.log(
      "EnrollStudent: Starting enrollment for",
      data.email,
      "in course",
      data.courseId
    );

    const response = await makeRequest("/teacher/courses/enroll-student", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    console.log("EnrollStudent: API response received:", response);

    // Only revalidate if the enrollment was successful
    if (response.success) {
      console.log("EnrollStudent: Revalidating path for course", data.courseId);
      revalidatePath(`/teacher/course/${data.courseId}`);
    }

    return response;
  } catch (error: any) {
    console.error("EnrollStudent: Error occurred:", {
      message: error?.message,
      name: error?.name,
      stack: error?.stack,
      data: data,
    });

    // Return error response instead of throwing
    return {
      success: false,
      message: error?.message || "حدث خطأ أثناء تسجيل الطالب",
    };
  }
}

// Get enrolled students for a course
export interface EnrolledStudent {
  id: string;
  enrollmentId?: string;
  firstName: string;
  lastName: string;
  email: string;
  progress: number;
  enrollmentDate: string;
  expiresAt?: string | null;
  enrollmentStatus?: string;
}

export interface CourseStudentsResponse {
  course: {
    id: string;
    title: string;
    teacher: {
      id: string;
      firstName: string;
      lastName: string;
      email: string;
    };
  };
  statistics: {
    totalStudents: number;
    studentsWithFullProgress: number;
    averageProgress: number;
    completionRate: number;
  };
  students: EnrolledStudent[];
  message: string;
}

export async function getCourseStudents(
  courseId: string
): Promise<CourseStudentsResponse> {
  const response = await makeRequest(
    `/teacher/courses/${courseId}/enrolled-students`
  );
  return response;
}

export async function removeStudentFromCourse(
  courseId: string,
  enrollmentId: string
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await makeRequest(
      `/teacher/courses/${courseId}/enrollments/${enrollmentId}`,
      { method: "DELETE" }
    );
    revalidatePath(`/teacher/course/${courseId}/students`);
    return {
      success: true,
      message: response?.message || "تم إزالة الطالب من الدورة بنجاح",
    };
  } catch (error: any) {
    return {
      success: false,
      message:
        error?.message || "حدث خطأ أثناء إزالة الطالب من الدورة",
    };
  }
}

// Voucher Management
export async function createVoucher(data: CreateVoucherData): Promise<Voucher> {
  const voucher = await makeRequest("/teacher/vouchers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  revalidatePath("/teacher/vouchers");
  revalidatePath("/teacher/dashboard");
  return voucher;
}

export async function getMyVouchers(): Promise<Voucher[]> {
  const response = await makeRequest("/teacher/vouchers");
  // Handle different response formats
  if (Array.isArray(response)) {
    return response;
  } else if (response && Array.isArray(response.vouchers)) {
    return response.vouchers;
  } else if (response && Array.isArray(response.data)) {
    return response.data;
  } else {
    // Return empty array if response is not in expected format
    console.error("Unexpected vouchers response format:", response);
    return [];
  }
}

export async function getVoucher(voucherId: string): Promise<Voucher> {
  const response = await makeRequest(`/teacher/vouchers/${voucherId}`);
  return response;
}

export async function updateVoucher(
  voucherId: string,
  data: UpdateVoucherData
): Promise<Voucher> {
  const voucher = await makeRequest(`/teacher/vouchers/${voucherId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  revalidatePath("/teacher/vouchers");
  return voucher;
}

export async function deleteVoucher(voucherId: string): Promise<void> {
  await makeRequest(`/teacher/vouchers/${voucherId}`, { method: "DELETE" });
  revalidatePath("/teacher/vouchers");
}

// Notification Management
export async function createNotification(
  courseId: string,
  data: CreateNotificationData
): Promise<Notification> {
  const notification = await makeRequest(
    `/teacher/courses/${courseId}/notifications`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  revalidatePath("/teacher/notifications");
  return normalizeTeacherNotification(notification);
}

export async function getMyNotifications(): Promise<Notification[]> {
  const response = await makeRequest("/teacher/notifications");
  // Handle different response formats
  let list: unknown[] = [];
  if (Array.isArray(response)) {
    list = response;
  } else if (response && Array.isArray((response as { notifications?: unknown[] }).notifications)) {
    list = (response as { notifications: unknown[] }).notifications;
  } else if (response && Array.isArray((response as { data?: unknown[] }).data)) {
    list = (response as { data: unknown[] }).data;
  } else {
    console.error("Unexpected notifications response format:", response);
    return [];
  }
  return list.map((item) => normalizeTeacherNotification(item));
}

export async function updateNotification(
  notificationId: string,
  data: UpdateNotificationData
): Promise<Notification> {
  const notification = await makeRequest(
    `/teacher/notifications/${notificationId}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  revalidatePath("/teacher/notifications");
  return normalizeTeacherNotification(notification);
}

export async function deleteNotification(
  notificationId: string
): Promise<void> {
  await makeRequest(`/teacher/notifications/${notificationId}`, {
    method: "DELETE",
  });
  revalidatePath("/teacher/notifications");
}

// Bio Management
export interface TeacherBioResponse {
  bio: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    profileImage?: string | null;
    bio?: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export interface UpdateBioResponse {
  message: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string | null;
    profileImage?: string | null;
    bio?: string | null;
    createdAt: string;
    updatedAt: string;
  };
}

export async function getTeacherBio(): Promise<TeacherBioResponse> {
  return makeRequest("/teacher/profile/bio");
}

export async function updateTeacherBio(
  bio: string
): Promise<UpdateBioResponse> {
  const response = await makeRequest("/teacher/profile/bio", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ bio }),
  });

  revalidatePath("/teacher/dashboard");
  return response;
}
