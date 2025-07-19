"use server";

import { api } from "@/lib/api";
import { Course } from "@/types/course";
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

export async function getCourses(): Promise<Course[]> {
  try {
    const response = await api.get<Course[]>("/courses");
    return response;
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
}

export async function getCourse(courseId: string): Promise<Course> {
  try {
    const response = await api.get<Course>(`/courses/${courseId}`);
    return response;
  } catch (error) {
    console.error("Error fetching course:", error);
    throw error;
  }
}

// ===== STUDENT COURSE ACTIONS =====

export async function enrollInCourse(courseId: string): Promise<void> {
  try {
    await api.post(`/courses/${courseId}/enroll`, {});
    revalidatePath(`/student/course/${courseId}`);
    revalidatePath("/student/dashboard");
  } catch (error) {
    console.error("Error enrolling in course:", error);
    throw error;
  }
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
