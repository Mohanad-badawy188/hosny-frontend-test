"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

// Types
export interface Course {
  id: number;
  title: string;
  description: string;
  categories: string[];
  price: number;
  level: string;
  duration: number;
  thumbnail?: string;
  status: "DRAFT" | "PUBLISHED" | "PENDING_REVIEW";
  createdAt: string;
  updatedAt: string;
}

export interface Module {
  id: number;
  title: string;
  order: number;
  courseId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Lesson {
  id: number;
  title: string;
  notes: string;
  order: number;
  duration: number;
  videoUrl?: string;
  moduleId: number;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalCourses: number;
  publishedCourses: number;
  draftCourses: number;
  totalEnrollments: number;
  totalModules: number;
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

export async function getMyCourses(): Promise<Course[]> {
  return makeRequest("/teacher/courses");
}

export async function getCourse(courseId: number): Promise<Course> {
  return makeRequest(`/teacher/courses/${courseId}`);
}

export async function updateCourse(
  courseId: number,
  data: UpdateCourseData
): Promise<Course> {
  const formData = new FormData();

  if (data.title) formData.append("title", data.title);
  if (data.description) formData.append("description", data.description);
  if (data.categories)
    formData.append("categories", JSON.stringify(data.categories));
  if (data.price) formData.append("price", data.price.toString());
  if (data.level) formData.append("level", data.level);
  if (data.duration) formData.append("duration", data.duration.toString());
  if (data.thumbnail) formData.append("thumbnail", data.thumbnail);

  const course = await makeMultipartRequest(
    `/teacher/courses/${courseId}`,
    formData,
    "PATCH"
  );
  revalidatePath("/teacher/dashboard");
  revalidatePath(`/teacher/course/${courseId}`);
  return course;
}

export async function deleteCourse(courseId: number): Promise<void> {
  await makeRequest(`/teacher/courses/${courseId}`, { method: "DELETE" });
  revalidatePath("/teacher/dashboard");
}

// Module Management
export async function createModule(
  courseId: number,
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
  moduleId: number,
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

export async function deleteModule(moduleId: number): Promise<void> {
  await makeRequest(`/teacher/modules/${moduleId}`, { method: "DELETE" });
  revalidatePath("/teacher/course/[id]");
}

// Lesson Management
export async function createLesson(
  moduleId: number,
  data: CreateLessonData
): Promise<Lesson> {
  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("notes", data.notes);
  formData.append("order", data.order.toString());
  formData.append("duration", data.duration.toString());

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
  lessonId: number,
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

export async function deleteLesson(lessonId: number): Promise<void> {
  await makeRequest(`/teacher/lessons/${lessonId}`, { method: "DELETE" });
  revalidatePath("/teacher/course/[id]");
}

// Video Management
export async function getVideoStream(lessonId: number): Promise<Response> {
  const token = await getAuthToken();
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  return fetch(`${baseUrl}/teacher/lessons/${lessonId}/video`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export async function getVideoMetadata(lessonId: number): Promise<any> {
  return makeRequest(`/teacher/lessons/${lessonId}/video/metadata`);
}

// Dashboard
export async function getDashboardStats(): Promise<DashboardStats> {
  return makeRequest("/teacher/dashboard/stats");
}

// Additional helper functions for the frontend
export async function submitCourseForReview(courseId: number): Promise<Course> {
  return updateCourse(courseId, { status: "PENDING_REVIEW" });
}

export async function publishCourse(courseId: number): Promise<Course> {
  return updateCourse(courseId, { status: "PUBLISHED" });
}

export async function unpublishCourse(courseId: number): Promise<Course> {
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
export async function getCourseWithModules(courseId: number): Promise<{
  course: Course;
  modules: Module[];
}> {
  const [course, modules] = await Promise.all([
    getCourse(courseId),
    makeRequest(`/teacher/courses/${courseId}/modules`),
  ]);

  return { course, modules };
}

export async function getModuleWithLessons(moduleId: number): Promise<{
  module: Module;
  lessons: Lesson[];
}> {
  const [module, lessons] = await Promise.all([
    makeRequest(`/teacher/modules/${moduleId}`),
    makeRequest(`/teacher/modules/${moduleId}/lessons`),
  ]);

  return { module, lessons };
}
