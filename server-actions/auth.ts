"use server";

import { api } from "@/lib/api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logServerActionError } from "@/lib/error-logger";

// Types
export interface RegisterDto {
  email: string;
  // password: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

export interface LoginDto {
  email: string;
  // password: string;
}

export interface LoginRequestDto {
  email: string;
}

export interface LoginVerifyDto {
  email: string;
  otp: string;
}

export interface User {
  id: string;
  email: string;
  role: "STUDENT" | "TEACHER" | "ADMIN";
  name: string;
  phoneNumber: string | null;
  gender?: "MALE" | "FEMALE" | "OTHER" | null;
}

export interface LoginResponse {
  access_token: string;
  user: User;
}

export interface Teacher {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: string;
}

export interface VerificationUserData {
  email: string;
  phoneNumber: string;
  role: "STUDENT" | "TEACHER" | "ADMIN";
  name: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
}

// Registration Actions
export async function registerStudent(data: RegisterDto) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/register/student",
      data
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Registration failed",
    };
  }
}

export async function registerTeacher(data: RegisterDto) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/register/teacher",
      data
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Registration failed",
    };
  }
}

// Login Actions
export async function login(data: LoginDto) {
  try {
    const response = await api.post<LoginResponse>("/auth/login", data);
    // The API response is wrapped, so we need to access the actual data
    const cookieStore = await cookies();
    if (response) {
      cookieStore.set("token", response.access_token);
      cookieStore.set("user", JSON.stringify(response.user));
    }
    return { success: true, data: response };
  } catch (error: any) {
    logServerActionError(error, "login", { email: data.email });
    return {
      success: false,
      error:
        error?.response?.data?.message ||
        error?.data?.message ||
        error?.message ||
        "Login failed",
    };
  }
}

// New OTP-based Login Actions
export async function loginRequest(data: LoginRequestDto) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/login/request",
      data
    );
    return { success: true, message: response.message, data: response };
  } catch (error: any) {
    // Check if error contains user data (verification errors)
    if (error?.response?.data || error?.data) {
      const errorData = error.response?.data || error.data;
      // Log error details for debugging
      logServerActionError(error, "loginRequest", { email: data.email });

      return {
        success: false,
        error: errorData.message || "Login request failed",
        user: {
          email: errorData.email,
          phoneNumber: errorData.phoneNumber,
          role: errorData.role,
          name: errorData.name,
          isEmailVerified: errorData.isEmailVerified,
          isPhoneVerified: errorData.isPhoneVerified,
        } as VerificationUserData,
      };
    }

    return {
      success: false,
      error: error instanceof Error ? error.message : "Login request failed",
    };
  }
}

export async function loginVerify(data: LoginVerifyDto) {
  try {
    const response = await api.post<LoginResponse>("/auth/login/verify", data);
    // The API response is wrapped, so we need to access the actual data
    const cookieStore = await cookies();
    if (response) {
      cookieStore.set("token", response.access_token);
      cookieStore.set("user", JSON.stringify(response.user));
    }
    return { success: true, data: response };
  } catch (error: any) {
    logServerActionError(error, "loginVerify", { email: data.email });
    return {
      success: false,
      error:
        error?.response?.data?.message ||
        error?.data?.message ||
        error?.message ||
        "Login verification failed",
    };
  }
}

// Email Verification
export async function verifyEmail(data: {
  email: string;
  otp: string;
  userType?: "student" | "teacher";
}) {
  try {
    const response = await api.post<LoginResponse>("/auth/verify-email", {
      email: data.email,
      otp: data.otp,
    });

    // Set cookies for students (like phone verification did), teachers should login manually
    if (data.userType === "student") {
      const cookieStore = cookies();
      if (response) {
        cookieStore.set("token", response.access_token);
        cookieStore.set("user", JSON.stringify(response.user));
      }
    }

    return {
      success: true,
      message:
        response.message ||
        "Email verified successfully! Your account is now active.",
      data: response, // Return the full response for access to tokens and user data
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Email verification failed",
    };
  }
}

// Phone Verification
export async function verifyPhone(data: {
  phoneNumber: string;
  otp: string;
  userType?: "student" | "teacher";
}) {
  try {
    const response = await api.post<LoginResponse>("/auth/verify-phone", {
      phoneNumber: data.phoneNumber,
      otp: data.otp,
    });

    // Only set cookies for students, teachers should login manually
    if (data.userType === "student") {
      const cookieStore = cookies();
      if (response) {
        cookieStore.set("token", response.access_token);
        cookieStore.set("user", JSON.stringify(response.user));
      }
    }

    return {
      success: true,
      message: "Phone verified successfully! Your account is now active.",
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Phone verification failed",
    };
  }
}

// Password Reset Actions
export async function forgotPassword(email: string) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/forgot-password",
      {
        email,
      }
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Password reset request failed",
    };
  }
}

export async function resetPassword(token: string, newPassword: string) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/reset-password",
      {
        token,
        newPassword,
      }
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Password reset failed",
    };
  }
}

// Resend Email Verification OTP
export async function resendEmailVerification(email: string) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/resend-email-verification",
      { email }
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to resend email verification",
    };
  }
}

// Resend SMS Verification OTP
export async function resendSmsVerification(phoneNumber: string) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/resend-sms-verification",
      { phoneNumber }
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to resend SMS verification",
    };
  }
}

// Legacy function - keep for backwards compatibility
export async function resendVerification(email: string) {
  return resendEmailVerification(email);
}

// Admin Management Actions (Admin Only)
export async function getPendingTeachers(token: string) {
  try {
    const response = await api.get<{ teachers: Teacher[] }>(
      "/auth/admin/pending-teachers"
    );
    return { success: true, data: response.data?.teachers || [] };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Failed to fetch pending teachers",
    };
  }
}

export async function activateTeacher(teacherId: string, token: string) {
  try {
    const response = await api.put<{ message: string }>(
      `/auth/admin/activate-teacher/${teacherId}`,
      {}
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to activate teacher",
    };
  }
}

export async function deactivateTeacher(teacherId: string, token: string) {
  try {
    const response = await api.put<{ message: string }>(
      `/auth/admin/deactivate-teacher/${teacherId}`,
      {}
    );
    return { success: true, message: response.message };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error ? error.message : "Failed to deactivate teacher",
    };
  }
}
export async function logout() {
  const cookieStore = cookies();
  cookieStore.delete("token");
  cookieStore.delete("user");
  redirect("/login");
}
export const getUser = async (): Promise<User | null> => {
  const cookieStore = cookies();
  const user = cookieStore.get("user");
  return user ? JSON.parse(user.value) : null;
};

/**
 * Get current authenticated user from /auth/me endpoint
 * Returns user information including gender
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const response = await api.get<User>("/auth/me");
    return response;
  } catch (error: any) {
    console.error("Error fetching current user:", error);
    // If unauthorized, return null instead of throwing
    if (error?.response?.status === 401 || error?.status === 401) {
      return null;
    }
    throw new Error(error.message || "Failed to fetch current user");
  }
}
