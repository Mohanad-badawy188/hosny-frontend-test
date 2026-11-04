"use server";

import { api } from "@/lib/api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { logServerActionError } from "@/lib/error-logger";
import {
  clearAuthSessionCookies,
  setAuthSessionCookies,
} from "@/lib/auth-session";
import type { SurveyGender } from "@/types/survey";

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
  surveyCompleted?: boolean;
  surveyCharacterImageUrl?: string | null;
  surveyGender?: SurveyGender;
  surveyUniversity?: { id: string; name: string };
  surveyFaculty?: { id: string; name: string };
  surveyDepartment?: { id: string; name: string };
}

export interface LoginResponse {
  access_token: string;
  refresh_token?: string;
  refreshToken?: string;
  user: User;
  message?: string;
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

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

function extractRefreshTokenFromSetCookieHeader(
  response: Response,
): string | undefined {
  const setCookieValues =
    (
      response.headers as unknown as { getSetCookie?: () => string[] }
    ).getSetCookie?.() || [];

  for (const cookieValue of setCookieValues) {
    const match = cookieValue.match(/(?:^|;\s*)refresh_token=([^;]+)/);
    if (match?.[1]) {
      return decodeURIComponent(match[1]);
    }
  }

  const singleSetCookieHeader = response.headers.get("set-cookie");
  if (!singleSetCookieHeader) return undefined;
  const fallbackMatch = singleSetCookieHeader.match(/refresh_token=([^;]+)/);
  return fallbackMatch?.[1] ? decodeURIComponent(fallbackMatch[1]) : undefined;
}

async function postAuthJson<T>(
  endpoint: string,
  body: unknown,
): Promise<{
  data: T;
  refreshToken?: string;
}> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include",
  });

  let data: any = {};
  try {
    data = await response.json();
  } catch {
    data = {
      message: `Server returned ${response.status} ${response.statusText}`,
    };
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || `HTTP error! status: ${response.status}`,
    );
    (error as any).response = { data, status: response.status };
    (error as any).data = data;
    (error as any).status = response.status;
    throw error;
  }

  const refreshToken =
    data?.refresh_token ||
    data?.refreshToken ||
    extractRefreshTokenFromSetCookieHeader(response);

  return { data: data as T, refreshToken };
}

function assertRefreshTokenPresent(
  refreshToken: string | undefined,
  flow: string,
): string {
  if (!refreshToken) {
    throw new Error(
      `Session persistence setup failed (${flow}): refresh token was not returned by backend response/cookies`,
    );
  }
  return refreshToken;
}

// Registration Actions
export async function registerStudent(data: RegisterDto) {
  try {
    const response = await api.post<{ message: string }>(
      "/auth/register/student",
      data,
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
      data,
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
    const { data: response, refreshToken } = await postAuthJson<LoginResponse>(
      "/auth/login",
      data,
    );
    const requiredRefreshToken = assertRefreshTokenPresent(
      refreshToken,
      "login",
    );
    if (response) {
      await setAuthSessionCookies({
        accessToken: response.access_token,
        refreshToken: requiredRefreshToken,
        user: response.user,
      });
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
      data,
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
    const { data: response, refreshToken } = await postAuthJson<LoginResponse>(
      "/auth/login/verify",
      data,
    );
    const requiredRefreshToken = assertRefreshTokenPresent(
      refreshToken,
      "loginVerify",
    );
    if (response) {
      await setAuthSessionCookies({
        accessToken: response.access_token,
        refreshToken: requiredRefreshToken,
        user: response.user,
      });
    }
    // refreshToken is returned for the TEMPORARY cross-app handoff only
    // (lib/cross-app-handoff.ts). Remove that field when handoff is deleted.
    return {
      success: true,
      data: response,
      refreshToken: requiredRefreshToken,
    };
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
    const { data: response, refreshToken } = await postAuthJson<LoginResponse>(
      "/auth/verify-email",
      {
        email: data.email,
        otp: data.otp,
      },
    );

    // Set cookies for students (like phone verification did), teachers should login manually
    if (data.userType === "student") {
      const requiredRefreshToken = assertRefreshTokenPresent(
        refreshToken,
        "verifyEmail",
      );
      if (response) {
        await setAuthSessionCookies({
          accessToken: response.access_token,
          refreshToken: requiredRefreshToken,
          user: response.user,
        });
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
    const { data: response, refreshToken } = await postAuthJson<LoginResponse>(
      "/auth/verify-phone",
      {
        phoneNumber: data.phoneNumber,
        otp: data.otp,
      },
    );

    // Only set cookies for students, teachers should login manually
    if (data.userType === "student") {
      const requiredRefreshToken = assertRefreshTokenPresent(
        refreshToken,
        "verifyPhone",
      );
      if (response) {
        await setAuthSessionCookies({
          accessToken: response.access_token,
          refreshToken: requiredRefreshToken,
          user: response.user,
        });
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
      },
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
      },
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
      { email },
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
      { phoneNumber },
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
      "/auth/admin/pending-teachers",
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
      {},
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
      {},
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
  try {
    await api.post("/auth/logout", {});
  } catch (error) {
    logServerActionError(error, "logout");
  }
  await clearAuthSessionCookies();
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

/**
 * Re-fetch /auth/me and sync the user cookie so getUser() stays up to date.
 */
export async function refreshAuthUser(): Promise<User | null> {
  const user = await getCurrentUser();
  if (!user) return null;

  const cookieStore = await cookies();
  const accessToken = cookieStore.get("token")?.value;
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (accessToken) {
    await setAuthSessionCookies({
      accessToken,
      refreshToken,
      user,
    });
  }

  return user;
}
