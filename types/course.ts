import { User } from "./user";

export interface Course {
  id: string;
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
  teacher: User;
  modules: Module[];
  _count?: {
    enrollments?: number;
  };
  rating: number;
  ratingCount: number;
  lessonsCount: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  order: number;
  courseId: string;
  createdAt: string;
  updatedAt: string;
  lessons: Lesson[];
  isExpanded?: boolean;
}

export interface Lesson {
  id: string;
  title: string;
  notes: string;
  description: string;
  order: number;
  duration: number;
  videoUrl?: string;
  moduleId: string;
  createdAt: string;
  updatedAt: string;
  completed?: boolean;
  type?: "video" | "document";
  thumbnail?: string;
}

export interface EditCourseData {
  title: string;
  description: string;
  categories: string[];
  price: number;
  duration: number;
  level: string;
  thumbnail?: File;
}
