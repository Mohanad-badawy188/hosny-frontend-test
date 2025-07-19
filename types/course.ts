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
  totalLessons?: number;

  _count?: {
    enrollments?: number;
  };
  rating: number;
  ratingCount: number;
  lessonsCount: number;
  comments: Comment[];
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
  userProgress: {
    id: string;
    userId: string;
    lessonId: string;
    progress: number;
    isCompleted: boolean;
  }[];
  _count?: {
    comments: number;
  };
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

export interface Comment {
  id: string;
  content: string;
  lessonId: string;
  userId: string;
  parentCommentId?: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    profileImage?: string;
  };
  childrenComment?: Comment[];
  _count?: {
    childrenComment: number;
  };
}
export interface EnrolledCourse {
  id: string;
  course: Course;
  progress: number;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
