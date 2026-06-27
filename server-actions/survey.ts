"use server";

import { api } from "@/lib/api";
import {
  SurveyApiError,
  type SubmitSurveyPayload,
  type SubmitSurveyResponse,
  type SurveyDepartmentsResponse,
  type SurveyFacultiesResponse,
  type SurveyUniversitiesResponse,
} from "@/types/survey";

export type {
  SurveyDepartmentOption as SurveyDepartment,
  SurveyFacultyOption as SurveyFaculty,
  SurveyGender,
  SurveyUniversityOption as SurveyUniversity,
  SubmitSurveyPayload as SubmitSurveyDto,
  SubmitSurveyResponse,
  SurveyDepartmentsResponse,
  SurveyFacultiesResponse,
  SurveyUniversitiesResponse,
} from "@/types/survey";

function toSurveyApiError(error: unknown, fallback: string): SurveyApiError {
  const err = error as {
    message?: string;
    status?: number;
    response?: { status?: number; data?: { message?: string } };
    data?: { message?: string };
  };
  const status = err.status ?? err.response?.status ?? 500;
  const message =
    err.response?.data?.message ??
    err.data?.message ??
    err.message ??
    fallback;
  return new SurveyApiError(message, status);
}

/**
 * Get active survey universities for the student onboarding flow.
 */
export async function getSurveyUniversities(): Promise<SurveyUniversitiesResponse> {
  try {
    const response = await api.get<SurveyUniversitiesResponse>(
      "/student/survey/universities"
    );
    return response;
  } catch (error: unknown) {
    console.error("Error fetching survey universities:", error);
    throw toSurveyApiError(error, "Failed to fetch survey universities");
  }
}

/**
 * Get active survey faculties for a selected survey university.
 */
export async function getSurveyFaculties(
  universityId: string
): Promise<SurveyFacultiesResponse> {
  try {
    const response = await api.get<SurveyFacultiesResponse>(
      `/student/survey/universities/${universityId}/faculties`
    );
    return response;
  } catch (error: unknown) {
    console.error("Error fetching survey faculties:", error);
    throw toSurveyApiError(error, "Failed to fetch survey faculties");
  }
}

/**
 * Get active survey departments for a selected survey faculty.
 */
export async function getSurveyDepartments(
  facultyId: string
): Promise<SurveyDepartmentsResponse> {
  try {
    const response = await api.get<SurveyDepartmentsResponse>(
      `/student/survey/faculties/${facultyId}/departments`
    );
    return response;
  } catch (error: unknown) {
    console.error("Error fetching survey departments:", error);
    throw toSurveyApiError(error, "Failed to fetch survey departments");
  }
}

/**
 * Submit the student survey (gender, faculty, department).
 */
export async function submitStudentSurvey(
  data: SubmitSurveyPayload
): Promise<
  | { success: true; data: SubmitSurveyResponse }
  | { success: false; status: number; message: string }
> {
  try {
    const response = await api.post<SubmitSurveyResponse>(
      "/student/survey/submit",
      data
    );
    return { success: true, data: response };
  } catch (error: unknown) {
    console.error("Error submitting student survey:", error);
    const apiError = toSurveyApiError(error, "Failed to submit survey");
    return {
      success: false,
      status: apiError.status,
      message: apiError.message,
    };
  }
}
