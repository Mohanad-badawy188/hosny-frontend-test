export interface User {
  id: string;
  email: string;
  role: "STUDENT" | "TEACHER" | "ADMIN";
  firstName: string;
  lastName: string;
  phoneNumber: string;
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}
