"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { User as UserIcon, UserCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  getSurveyUniversities,
  getSurveyFaculties,
  getSurveyDepartments,
  submitStudentSurvey,
} from "@/server-actions/survey";
import {
  resolveSurveyCharacterImageUrl,
  universityPreviewImage,
} from "@/lib/survey-character";
import { cn } from "@/lib/utils";
import type {
  SurveyDepartmentOption,
  SurveyFacultyOption,
  SurveyGender,
  SurveyUniversityOption,
} from "@/types/survey";

interface SurveyWizardState {
  gender: SurveyGender | null;
  university: SurveyUniversityOption | null;
  faculty: SurveyFacultyOption | null;
  department: SurveyDepartmentOption | null;
}

interface SurveyWizardProps {
  onComplete: () => void | Promise<void>;
}

const STEP_LABELS = ["النوع", "الجامعة", "الكلية", "القسم"] as const;

export default function SurveyWizard({ onComplete }: SurveyWizardProps) {
  const [selectionStep, setSelectionStep] = useState(1);
  const [wizard, setWizard] = useState<SurveyWizardState>({
    gender: null,
    university: null,
    faculty: null,
    department: null,
  });

  const [universities, setUniversities] = useState<SurveyUniversityOption[]>(
    []
  );
  const [faculties, setFaculties] = useState<SurveyFacultyOption[]>([]);
  const [departments, setDepartments] = useState<SurveyDepartmentOption[]>([]);

  const [isLoadingUniversities, setIsLoadingUniversities] = useState(true);
  const [isLoadingFaculties, setIsLoadingFaculties] = useState(false);
  const [isLoadingDepartments, setIsLoadingDepartments] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const loadUniversities = async () => {
      setIsLoadingUniversities(true);
      try {
        const data = await getSurveyUniversities();
        setUniversities(data.universities);
        if (data.universities.length === 0) {
          toast.info("لا توجد جامعات متاحة حالياً. يرجى المحاولة لاحقاً.");
        }
      } catch (error) {
        console.error("Error fetching survey universities:", error);
        toast.error(
          error instanceof Error
            ? error.message
            : "حدث خطأ أثناء جلب الجامعات"
        );
      } finally {
        setIsLoadingUniversities(false);
      }
    };
    loadUniversities();
  }, []);

  const handleGenderSelect = (gender: SurveyGender) => {
    setWizard((prev) => ({
      ...prev,
      gender,
      university: null,
      faculty: null,
      department: null,
    }));
    setFaculties([]);
    setDepartments([]);
    setSelectionStep(2);
  };

  const handleUniversitySelect = (university: SurveyUniversityOption) => {
    setWizard((prev) => ({
      ...prev,
      university,
      faculty: null,
      department: null,
    }));
    setFaculties([]);
    setDepartments([]);
  };

  const handleFacultySelect = (faculty: SurveyFacultyOption) => {
    setWizard((prev) => ({
      ...prev,
      faculty,
      department: null,
    }));
    setDepartments([]);
  };

  const handleDepartmentSelect = (department: SurveyDepartmentOption) => {
    setWizard((prev) => ({ ...prev, department }));
  };

  const handleUniversityNext = async () => {
    if (!wizard.university) return;

    setIsLoadingFaculties(true);
    try {
      const data = await getSurveyFaculties(wizard.university.id);
      setFaculties(data.faculties);
      if (data.faculties.length === 0) {
        toast.info("لا توجد كليات متاحة لهذه الجامعة.");
        return;
      }
      setSelectionStep(3);
    } catch (error) {
      console.error("Error fetching survey faculties:", error);
      toast.error(
        error instanceof Error ? error.message : "حدث خطأ أثناء جلب الكليات"
      );
    } finally {
      setIsLoadingFaculties(false);
    }
  };

  const handleFacultyNext = async () => {
    if (!wizard.faculty) return;

    setIsLoadingDepartments(true);
    try {
      const data = await getSurveyDepartments(wizard.faculty.id);
      setDepartments(data.departments);
      if (data.departments.length === 0) {
        toast.info("لا توجد أقسام متاحة لهذه الكلية.");
        return;
      }
      setSelectionStep(4);
    } catch (error) {
      console.error("Error fetching survey departments:", error);
      toast.error(
        error instanceof Error ? error.message : "حدث خطأ أثناء جلب الأقسام"
      );
    } finally {
      setIsLoadingDepartments(false);
    }
  };

  const handleSubmit = async () => {
    if (!wizard.gender || !wizard.faculty || !wizard.department) return;

    setIsSubmitting(true);
    try {
      const result = await submitStudentSurvey({
        gender: wizard.gender,
        surveyFacultyId: wizard.faculty.id,
        surveyDepartmentId: wizard.department.id,
      });

      if (result.success) {
        await onComplete();
        toast.success("تم حفظ الاستبيان بنجاح");
        return;
      }

      if (result.status === 409) {
        await onComplete();
        toast.info("تم إكمال الاستبيان مسبقاً");
        return;
      }

      toast.error(result.message);
    } catch (error) {
      console.error("Error submitting survey:", error);
      toast.error("حدث خطأ أثناء حفظ الاستبيان");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    if (selectionStep === 4) {
      setSelectionStep(3);
      setWizard((prev) => ({ ...prev, department: null }));
      setDepartments([]);
    } else if (selectionStep === 3) {
      setSelectionStep(2);
      setWizard((prev) => ({ ...prev, faculty: null, department: null }));
      setFaculties([]);
      setDepartments([]);
    } else if (selectionStep === 2) {
      setSelectionStep(1);
      setWizard((prev) => ({
        ...prev,
        university: null,
        faculty: null,
        department: null,
      }));
      setFaculties([]);
      setDepartments([]);
    }
  };

  const renderGenderIcon = (
    gender: SurveyGender | null,
    className: string
  ) => {
    if (gender === "MALE") return <UserIcon className={className} />;
    if (gender === "FEMALE") return <UserCircle className={className} />;
    return null;
  };

  const isBusy =
    isSubmitting ||
    isLoadingFaculties ||
    isLoadingDepartments ||
    isLoadingUniversities;

  return (
    <Card
      className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl"
      style={{
        background:
          "linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)",
      }}
    >
      <CardContent className="p-6">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-white rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(selectionStep / 4) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-3 gap-0.5">
            {STEP_LABELS.map((label, index) => {
              const stepNum = index + 1;
              const isActive = selectionStep >= stepNum;
              const isDone = selectionStep > stepNum;
              return (
                <div key={label} className="flex items-center gap-0.5 min-w-0">
                  {index > 0 && (
                    <div className="hidden sm:block flex-1 h-0.5 mx-0.5 bg-white/20 min-w-[4px]" />
                  )}
                  <div
                    className={cn(
                      "w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-all shrink-0",
                      isActive
                        ? "bg-white text-[#4b154c]"
                        : "bg-white/20 text-white/60"
                    )}
                  >
                    {isDone ? "✓" : stepNum}
                  </div>
                  <span
                    className={cn(
                      "text-[8px] sm:text-[10px] font-medium transition-all truncate",
                      isActive ? "text-white" : "text-white/60"
                    )}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step 1: Gender */}
        {selectionStep === 1 && (
          <div className="text-center">
            <h3 className="text-xl font-bold text-white mb-6">اختار النوع</h3>
            <div className="flex gap-4 justify-center">
              <button
                type="button"
                onClick={() => handleGenderSelect("MALE")}
                disabled={isBusy}
                className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-xl transition-all border-2 border-transparent hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <UserIcon className="w-12 h-12 text-white" />
                <span className="text-white font-medium">ذكر</span>
              </button>
              <button
                type="button"
                onClick={() => handleGenderSelect("FEMALE")}
                disabled={isBusy}
                className="flex flex-col items-center gap-3 p-6 bg-white/10 hover:bg-white/20 rounded-xl transition-all border-2 border-transparent hover:border-white/30 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <UserCircle className="w-12 h-12 text-white" />
                <span className="text-white font-medium">أنثى</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: University */}
        {selectionStep === 2 && wizard.gender && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              اختار جامعتك
            </h3>
            {isLoadingUniversities ? (
              <p className="text-center text-sm text-white/80">
                جاري التحميل...
              </p>
            ) : universities.length === 0 ? (
              <p className="text-center text-sm text-white/80">
                لا توجد جامعات متاحة حالياً
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                {universities.map((uni) => {
                  const preview = universityPreviewImage(uni, wizard.gender!);
                  const isSelected = wizard.university?.id === uni.id;
                  return (
                    <button
                      key={uni.id}
                      type="button"
                      onClick={() => handleUniversitySelect(uni)}
                      disabled={isBusy}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl transition-all text-right disabled:opacity-50",
                        isSelected
                          ? "bg-white text-[#4b154c] border-2 border-white"
                          : "bg-white/10 hover:bg-white/20 text-white border-2 border-transparent"
                      )}
                    >
                      <Avatar className="w-10 h-10 shrink-0">
                        {preview ? (
                          <AvatarImage
                            src={preview}
                            alt=""
                            className="object-contain"
                          />
                        ) : null}
                        <AvatarFallback
                          className={cn(
                            isSelected
                              ? "bg-[#4b154c]/10 text-[#4b154c]"
                              : "bg-white/20 text-white"
                          )}
                        >
                          {renderGenderIcon(wizard.gender, "w-5 h-5")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm flex-1">
                        {uni.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={isBusy}
                className="flex-1 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
              >
                رجوع
              </Button>
              <Button
                type="button"
                onClick={handleUniversityNext}
                disabled={
                  !wizard.university ||
                  isLoadingFaculties ||
                  isBusy ||
                  universities.length === 0
                }
                className="flex-1 bg-white text-[#4b154c] hover:bg-white/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoadingFaculties ? "جاري التحميل..." : "التالي"}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Faculty */}
        {selectionStep === 3 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              اختار الكلية
            </h3>
            {faculties.length === 0 ? (
              <p className="text-center text-sm text-white/80">
                لا توجد كليات متاحة
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                {faculties.map((faculty) => {
                  const isSelected = wizard.faculty?.id === faculty.id;
                  return (
                    <button
                      key={faculty.id}
                      type="button"
                      onClick={() => handleFacultySelect(faculty)}
                      disabled={isBusy}
                      className={cn(
                        "p-3 rounded-xl transition-all text-right font-medium text-sm disabled:opacity-50",
                        isSelected
                          ? "bg-white text-[#4b154c] border-2 border-white"
                          : "bg-white/10 hover:bg-white/20 text-white border-2 border-transparent"
                      )}
                    >
                      {faculty.name}
                    </button>
                  );
                })}
              </div>
            )}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={isBusy}
                className="flex-1 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
              >
                رجوع
              </Button>
              <Button
                type="button"
                onClick={handleFacultyNext}
                disabled={
                  !wizard.faculty ||
                  isLoadingDepartments ||
                  isBusy ||
                  faculties.length === 0
                }
                className="flex-1 bg-white text-[#4b154c] hover:bg-white/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoadingDepartments ? "جاري التحميل..." : "التالي"}
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Department with character preview */}
        {selectionStep === 4 && wizard.gender && wizard.university && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4 text-center">
              اختار القسم
            </h3>
            {departments.length === 0 ? (
              <p className="text-center text-sm text-white/80">
                لا توجد أقسام متاحة
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2 max-h-56 overflow-y-auto">
                {departments.map((dept) => {
                  const previewUrl = resolveSurveyCharacterImageUrl({
                    gender: wizard.gender!,
                    departmentImageUrl: dept.imageUrl,
                    maleFallbackImageUrl:
                      wizard.university!.maleFallbackImageUrl,
                    femaleFallbackImageUrl:
                      wizard.university!.femaleFallbackImageUrl,
                  });
                  const isSelected = wizard.department?.id === dept.id;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      onClick={() => handleDepartmentSelect(dept)}
                      disabled={isBusy}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-xl transition-all text-right disabled:opacity-50",
                        isSelected
                          ? "bg-white text-[#4b154c] border-2 border-white"
                          : "bg-white/10 hover:bg-white/20 text-white border-2 border-transparent"
                      )}
                    >
                      <Avatar className="w-12 h-12 shrink-0 border border-white/20">
                        {previewUrl ? (
                          <AvatarImage
                            src={previewUrl}
                            alt=""
                            className="object-contain"
                          />
                        ) : null}
                        <AvatarFallback
                          className={cn(
                            isSelected
                              ? "bg-[#4b154c]/10 text-[#4b154c]"
                              : "bg-white/20 text-white"
                          )}
                        >
                          {renderGenderIcon(wizard.gender, "w-6 h-6")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm flex-1">
                        {dept.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                disabled={isBusy}
                className="flex-1 bg-white/10 border-white/30 text-white hover:bg-white/20 hover:text-white"
              >
                رجوع
              </Button>
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={!wizard.department || isSubmitting}
                className="flex-1 bg-white text-[#4b154c] hover:bg-white/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "جاري الحفظ..." : "إتمام"}
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
