import { Course } from "./course";

export interface Notification {
  id: string;
  courseId: string;
  header: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  course?: {
    id: string;
    title: string;
  };
}

export interface CreateNotificationData {
  header: string;
  description: string;
}

export interface UpdateNotificationData {
  header?: string;
  description?: string;
}

