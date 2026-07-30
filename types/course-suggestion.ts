export type CourseSuggestionStatus =
  | "PENDING"
  | "REVIEWED"
  | "DONE"
  | "REJECTED";

export interface CourseSuggestionDto {
  courseName: string;
  university: string;
  studentName: string;
  studentNumber: string;
  courseCode: string;
}

export interface CourseSuggestion {
  id: string;
  courseName: string;
  university: string;
  studentName: string;
  studentNumber: string;
  courseCode: string;
  userId?: string | null;
  status: CourseSuggestionStatus;
  adminNote?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CourseSuggestionResponse {
  id: string;
  message: string;
}
