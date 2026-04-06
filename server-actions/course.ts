"use server";

import { api } from "@/lib/api";
import { Category, Course } from "@/types/course";
import { revalidatePath } from "next/cache";

// Types for comments
export interface CreateCommentData {
  content: string;
  parentCommentId?: string;
}

export interface UpdateCommentData {
  content: string;
}

// ===== COMMENT SERVER ACTIONS =====

export async function createComment(
  lessonId: string,
  data: CreateCommentData
): Promise<any> {
  try {
    const response = await api.post<Comment>(
      `/courses/lessons/${lessonId}/comments`,
      data
    );
    revalidatePath(`/course/${lessonId}`);
    return response;
  } catch (error) {
    console.error("Error creating comment:", error);
    throw error;
  }
}

export async function getLessonComments(lessonId: string): Promise<any[]> {
  try {
    const response = await api.get<Comment[]>(
      `/courses/lessons/${lessonId}/comments`
    );
    console.log(response);
    return response;
  } catch (error) {
    console.error("Error fetching lesson comments:", error);
    throw error;
  }
}

export async function updateComment(
  commentId: string,
  data: UpdateCommentData
): Promise<any> {
  try {
    const response = await api.put<Comment>(
      `/courses/comments/${commentId}`,
      data
    );
    revalidatePath(`/course/${commentId}`);
    return response;
  } catch (error) {
    console.error("Error updating comment:", error);
    throw error;
  }
}

export async function deleteComment(commentId: string): Promise<void> {
  try {
    await api.delete(`/courses/comments/${commentId}`);
    revalidatePath(`/course/${commentId}`);
  } catch (error) {
    console.error("Error deleting comment:", error);
    throw error;
  }
}

// ===== COURSE SERVER ACTIONS =====

export interface SearchCoursesParams {
  search?: string;
  categories?: string[];
  level?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "title" | "rating" | "price" | "createdAt" | "duration";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
  universityId?: string;
  fieldId?: string;
}

export async function getCourses(
  params?: SearchCoursesParams
): Promise<{ courses: Course[]; total: number }> {
  try {
    const queryParams = new URLSearchParams();

    if (params?.search) {
      queryParams.append("search", params.search);
    }

    if (params?.categories && params.categories.length > 0) {
      queryParams.append("categories", params.categories.join(","));
    }

    if (params?.level) {
      queryParams.append("level", params.level);
    }

    if (params?.minPrice !== undefined) {
      queryParams.append("minPrice", params.minPrice.toString());
    }

    if (params?.maxPrice !== undefined) {
      queryParams.append("maxPrice", params.maxPrice.toString());
    }

    if (params?.sortBy) {
      queryParams.append("sortBy", params.sortBy);
    }

    if (params?.sortOrder) {
      queryParams.append("sortOrder", params.sortOrder);
    }

    if (params?.page) {
      queryParams.append("page", params.page.toString());
    }

    if (params?.limit) {
      queryParams.append("limit", params.limit.toString());
    }

    if (params?.universityId) {
      queryParams.append("universityId", params.universityId);
    }

    if (params?.fieldId) {
      queryParams.append("fieldId", params.fieldId);
    }

    const url = `/courses${
      queryParams.toString() ? `?${queryParams.toString()}` : ""
    }`;
    const response = await api.get<Course[]>(url);
    console.log(response);
    return response;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
}

export async function getCourse(courseId: string): Promise<Course> {
  try {
    console.log(courseId);
    const response = await api.get<Course>(`/courses/${courseId}`);
    console.log(response);
    return response;
  } catch (error) {
    console.error("Error fetching course:", error);
    throw error;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const response = await api.get<Category[]>(`/courses/categories`);
    return response;
  } catch (error) {
    console.error("Error fetching categories:", error);
    throw error;
  }
}

// ===== PUBLIC UNIVERSITIES =====

export interface PublicField {
  id: string;
  name: string;
}

export interface PublicUniversity {
  id: string;
  name: string;
  image?: string | null;
  fields: PublicField[];
}

export interface PublicUniversitiesResponse {
  universities: PublicUniversity[];
  total: number;
}

/**
 * Get all universities (public endpoint - no authentication required)
 */
export async function getPublicUniversities(): Promise<PublicUniversitiesResponse> {
  try {
    const response = await api.get<PublicUniversitiesResponse>("/courses/universities");
    return response;
  } catch (error) {
    console.error("Error fetching universities:", error);
    throw error;
  }
}

// ===== WISHLIST SERVER ACTIONS =====

export async function addToWishlist(courseId: string): Promise<void> {
  try {
    await api.post(`/wishlist/${courseId}`, {
      courseId,
    });
    revalidatePath(`/course/${courseId}`);
  } catch (error) {
    console.error("Error adding to wishlist:", error);
    throw error;
  }
}

export async function removeFromWishlist(courseId: string): Promise<void> {
  try {
    await api.delete(`/wishlist/${courseId}`);
    revalidatePath(`/course/${courseId}`);
  } catch (error) {
    console.error("Error removing from wishlist:", error);
    throw error;
  }
}

export async function getWishlist(): Promise<Course[]> {
  try {
    const response = await api.get<Course[]>("/wishlist");
    return response;
  } catch (error) {
    console.error("Error fetching wishlist:", error);
    throw error;
  }
}

// ===== STUDENT COURSE ACTIONS =====

export async function enrollInCourse(courseId: string): Promise<void> {
  try {
    await api.post(`/student/enroll`, { courseId });
    revalidatePath(`/student/course/${courseId}`);
    revalidatePath("/student/dashboard");
  } catch (error) {
    console.error("Error enrolling in course:", error);
    throw error;
  }
}
export async function getVideoUrl(lessonId: string): Promise<{
  videoUrl: string;
}> {
  const response = await api.get<{ videoUrl: string }>(
    `/courses/lessons/${lessonId}/video`
  );
  return response;
}

export async function getCourseIntroVideoUrl(courseId: string): Promise<{
  videoUrl: string;
}> {
  const response = await api.get<{ videoUrl: string }>(
    `/courses/${courseId}/intro-video`
  );
  return response;
}
export async function markLessonAsCompleted(lessonId: string): Promise<void> {
  try {
    await api.post(`/lessons/${lessonId}/complete`, {});
    revalidatePath(`/student/course/${lessonId}`);
  } catch (error) {
    console.error("Error marking lesson as completed:", error);
    throw error;
  }
}

export async function getEnrolledCourses(): Promise<Course[]> {
  try {
    const response = await api.get<Course[]>("/student/courses");
    return response;
  } catch (error) {
    console.error("Error fetching enrolled courses:", error);
    throw error;
  }
}

export async function getAttachmentUrl(lessonId: string): Promise<{
  attachmentUrl: string;
  attachmentType?: string;
  attachmentSize?: number;
}> {
  try {
    const response = await api.get(`/courses/lessons/${lessonId}/attachment`);
    return response;
  } catch (error: any) {
    console.error("Error fetching attachment URL:", error);
    throw new Error(error.message || "Failed to fetch attachment URL");
  }
}

// ===== TEACHER PROFILE ACTIONS =====

export async function getTeacherById(teacherId: string): Promise<any> {
  try {
    // Since there's no /teachers/{id} endpoint, we get teacher info from courses
    const coursesResponse = await api.get<{ courses: Course[]; total: number }>(
      `/courses?teacherId=${teacherId}`
    );
    
    if (coursesResponse.courses && coursesResponse.courses.length > 0) {
      const teacher = coursesResponse.courses[0].teacher;
      // Calculate students count from enrollments
      const studentsCount = coursesResponse.courses.reduce((sum, course) => {
        return sum + (course._count?.enrollments || course.students || 0);
      }, 0);
      
      return {
        ...teacher,
        studentsCount,
      };
    }
    
    // If no courses found, try to get user info (fallback)
    // For now, return null and let the UI handle it
    return null;
  } catch (error) {
    console.error("Error fetching teacher:", error);
    throw error;
  }
}

export async function getCoursesByTeacher(teacherId: string): Promise<{
  courses: Course[];
  total: number;
}> {
  try {
    const response = await api.get<
      | Course[]
      | { courses: Course[]; total: number }
      | { data: { courses: Course[]; total: number } }
    >(`/courses?teacherId=${teacherId}`);
    if (Array.isArray(response)) {
      return { courses: response, total: response.length };
    }
    const payload =
      response &&
      typeof response === "object" &&
      "courses" in response &&
      Array.isArray((response as { courses: Course[] }).courses)
        ? (response as { courses: Course[]; total: number })
        : response &&
            typeof response === "object" &&
            "data" in response &&
            (response as { data: { courses: Course[] } }).data?.courses
          ? (response as { data: { courses: Course[]; total: number } }).data
          : { courses: [] as Course[], total: 0 };
    return {
      courses: payload.courses ?? [],
      total:
        typeof payload.total === "number"
          ? payload.total
          : (payload.courses?.length ?? 0),
    };
  } catch (error) {
    console.error("Error fetching teacher courses:", error);
    throw error;
  }
}
