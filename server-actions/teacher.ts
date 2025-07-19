"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { Course, Lesson } from "@/types/course";
import { Module } from "@/types/course";

export interface DashboardStats {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  totalEnrollments: number;
  totalModules: number;
  totalRevenue: number;
  averageRating: number;
  totalLessons: number;
}

export interface CreateCourseData {
  title: string;
  description: string;
  categories: string[];
  price: number;
  level: string;
  duration: number;
  thumbnail?: File;
}

export interface UpdateCourseData {
  title?: string;
  description?: string;
  categories?: string[];
  price?: number;
  level?: string;
  duration?: number;
  thumbnail?: File;
  status?: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW";
}

export interface CreateModuleData {
  title: string;
  order: number;
}

export interface UpdateModuleData {
  title?: string;
  order?: number;
}

export interface CreateLessonData {
  title: string;
  notes: string;
  order: number;
  duration: number;
  video?: File;
}

export interface UpdateLessonData {
  title?: string;
  notes?: string;
  order?: number;
  duration?: number;
  video?: File;
}

// Helper function to get auth token
async function getAuthToken(): Promise<string> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    throw new Error("Authentication required");
  }

  return token;
}

// Helper function to make API requests
async function makeRequest(
  endpoint: string,
  options: RequestInit = {}
): Promise<any> {
  const token = await getAuthToken();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  });
  console.log("response  123", response);

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Unknown error" }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Helper function to make multipart requests
async function makeMultipartRequest(
  endpoint: string,
  data: FormData,
  method: string = "POST"
): Promise<any> {
  const token = await getAuthToken();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const response = await fetch(`${baseUrl}${endpoint}`, {
    method: method,
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: data,
  });

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ message: "Unknown error" }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

// Course Management
export async function createCourse(data: CreateCourseData): Promise<Course> {
  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("description", data.description);
  formData.append("categories", data.categories.join(","));
  formData.append("price", data.price.toString());
  formData.append("level", data.level);
  formData.append("duration", data.duration.toString());

  if (data.thumbnail) {
    formData.append("thumbnail", data.thumbnail);
  }
  console.log(formData);

  const course = await makeMultipartRequest("/teacher/courses", formData);
  revalidatePath("/teacher/dashboard");
  return course;
}

export async function getMyCourses(
  status: "ALL" | "DRAFT" | "PENDING_REVIEW" | "PUBLISHED",
  page: number = 1,
  limit: number = 10
): Promise<{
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
  const statusQuery = status === "ALL" ? "" : `&status=${status}`;
  const paginationQuery = `?page=${page}&limit=${limit}`;
  const query =
    status === "ALL" ? paginationQuery : paginationQuery + statusQuery;
  const response = await makeRequest(`/teacher/courses${query}`);
  console.log(response);
  return response;
}

export async function getCourse(
  courseId: string,
  status: string = "ALL"
): Promise<Course> {
  const course = await makeRequest(
    status === "ALL"
      ? `/teacher/courses/${courseId}`
      : `/teacher/courses/${courseId}?status=${status}`
  );
  console.log(course);
  return course;
}

export async function updateCourse(
  courseId: string,
  data: UpdateCourseData,
  thumbnail?: File
): Promise<Course> {
  console.log(courseId);
  const formData = new FormData();
  if (data.title) formData.append("title", data.title);
  if (data.description) formData.append("description", data.description);
  if (data.categories) formData.append("categories", data.categories.join(","));
  if (data.price !== undefined) formData.append("price", data.price.toString());
  if (data.level) formData.append("level", data.level);
  if (data.duration !== undefined)
    formData.append("duration", data.duration.toString());
  if (data.status !== undefined)
    formData.append("status", data.status.toString());
  if (thumbnail) formData.append("thumbnail", thumbnail);

  const course = await makeMultipartRequest(
    `/teacher/courses/${courseId}`,
    formData,
    "PATCH"
  );
  revalidatePath("/teacher/dashboard");
  revalidatePath(`/teacher/course/${courseId}`);
  return course;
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
  formData.append("notes", data.notes);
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

export async function updateLesson(
  lessonId: string,
  data: UpdateLessonData
): Promise<Lesson> {
  const formData = new FormData();

  if (data.title) formData.append("title", data.title);
  if (data.notes) formData.append("notes", data.notes);
  if (data.order) formData.append("order", data.order.toString());
  if (data.duration) formData.append("duration", data.duration.toString());
  if (data.video) formData.append("video", data.video);

  const lesson = await makeMultipartRequest(
    `/teacher/lessons/${lessonId}`,
    formData
  );
  revalidatePath("/teacher/course/[id]");
  return lesson;
}

export async function deleteLesson(lessonId: string): Promise<void> {
  await makeRequest(`/teacher/lessons/${lessonId}`, { method: "DELETE" });
  revalidatePath("/teacher/course/[id]");
}

// Batch operations for better performance
export async function getVideoUrl(lessonId: string): Promise<{
  videoUrl: string;
}> {
  const response = await makeRequest(`/teacher/lessons/${lessonId}/video`, {
    method: "GET",
  });
  console.log("response", response);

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

export async function getVideoMetadata(lessonId: string): Promise<any> {
  return makeRequest(`/teacher/lessons/${lessonId}/video/metadata`);
}

// Dashboard
export async function getDashboardStats(): Promise<DashboardStats> {
  return makeRequest("/teacher/dashboard/stats");
}

// Additional helper functions for the frontend
export async function submitCourseForReview(courseId: string): Promise<Course> {
  return updateCourse(courseId, { status: "PENDING_REVIEW" });
}

export async function publishCourse(courseId: string): Promise<Course> {
  return updateCourse(courseId, { status: "PUBLISHED" });
}

export async function unpublishCourse(courseId: string): Promise<Course> {
  return updateCourse(courseId, { status: "DRAFT" });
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
  console.log("courseId", courseId);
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
