export type SurveyGender = "MALE" | "FEMALE";

export interface SurveyUniversityOption {
  id: string;
  name: string;
  maleFallbackImageUrl: string | null;
  femaleFallbackImageUrl: string | null;
}

export interface SurveyFacultyOption {
  id: string;
  name: string;
  surveyUniversityId: string;
}

export interface SurveyDepartmentOption {
  id: string;
  name: string;
  maleImageUrl: string | null;
  femaleImageUrl: string | null;
  surveyFacultyId: string;
}

export interface SurveyUniversitiesResponse {
  universities: SurveyUniversityOption[];
  total: number;
}

export interface SurveyFacultiesResponse {
  faculties: SurveyFacultyOption[];
  total: number;
}

export interface SurveyDepartmentsResponse {
  departments: SurveyDepartmentOption[];
  total: number;
}

export interface SubmitSurveyPayload {
  gender: SurveyGender;
  surveyFacultyId: string;
  surveyDepartmentId: string;
}

export interface SubmitSurveyResponse {
  message: string;
  surveyCompleted: true;
  characterImageUrl: string | null;
  gender: SurveyGender;
  surveyUniversity: { id: string; name: string };
  surveyFaculty: { id: string; name: string };
  surveyDepartment: { id: string; name: string };
}

export class SurveyApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "SurveyApiError";
    this.status = status;
  }
}
