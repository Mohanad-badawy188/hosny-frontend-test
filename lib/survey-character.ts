import type { SurveyGender, SurveyUniversityOption } from "@/types/survey";

export function resolveSurveyCharacterImageUrl(params: {
  gender: SurveyGender;
  departmentMaleImageUrl: string | null | undefined;
  departmentFemaleImageUrl: string | null | undefined;
  maleFallbackImageUrl: string | null | undefined;
  femaleFallbackImageUrl: string | null | undefined;
}): string | null {
  if (params.gender === "MALE" && params.departmentMaleImageUrl) {
    return params.departmentMaleImageUrl;
  }
  if (params.gender === "FEMALE" && params.departmentFemaleImageUrl) {
    return params.departmentFemaleImageUrl;
  }
  if (params.gender === "MALE") return params.maleFallbackImageUrl ?? null;
  if (params.gender === "FEMALE") return params.femaleFallbackImageUrl ?? null;
  return null;
}

export function universityPreviewImage(
  uni: SurveyUniversityOption,
  gender: SurveyGender
): string | null {
  return gender === "MALE"
    ? uni.maleFallbackImageUrl
    : uni.femaleFallbackImageUrl;
}
