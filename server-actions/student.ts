"use server";

import { api } from "@/lib/api";
import { Category, EnrolledCourse as EnrolledCourseType } from "@/types/course";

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
