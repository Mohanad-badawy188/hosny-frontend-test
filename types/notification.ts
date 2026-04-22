import { Course } from "./course";
import type {
  NotificationColorKey,
  NotificationIconKey,
} from "@/lib/notification-appearance";

export type { NotificationColorKey, NotificationIconKey };

export interface Notification {
  id: string;
  courseId: string;
  header: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  /** YYYY-MM-DD — day the notification appears on the student calendar */
  scheduledDate?: string | null;
  colorKey?: NotificationColorKey | null;
  iconKey?: NotificationIconKey | null;
  course?: {
    id: string;
    title: string;
  };
}

export interface CreateNotificationData {
  header: string;
  description: string;
  scheduledDate: string;
  colorKey: NotificationColorKey;
  iconKey: NotificationIconKey;
}

export interface UpdateNotificationData {
  header?: string;
  description?: string;
  scheduledDate?: string;
  colorKey?: NotificationColorKey;
  iconKey?: NotificationIconKey;
}

/** Student-facing notification row (includes read state + appearance) */
export interface StudentNotification extends Notification {
  readAt?: string | null;
}

