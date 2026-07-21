"use client";

import { Fragment, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "react-toastify";
import { User as UserIcon, UserCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

const STEP_LABELS = ["الجنس", "الجامعة", "الكلية", "القسم"] as const;

const stepTransition = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.35, ease: [0.22, 0.61, 0.36, 1] as const },
};

const listItemTransition = (index: number) => ({
  initial: { opacity: 0, x: 12 },
  animate: { opacity: 1, x: 0 },
  transition: { delay: index * 0.05, duration: 0.3, ease: [0.22, 0.61, 0.36, 1] as const },
});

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
  const [successPulse, setSuccessPulse] = useState(false);

  const isBusy =
    isSubmitting ||
    isLoadingFaculties ||
    isLoadingDepartments ||
    isLoadingUniversities;

  const finishSurvey = async () => {
    setSuccessPulse(true);
    await new Promise((resolve) => setTimeout(resolve, 550));
    await onComplete();
  };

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

  const handleUniversitySelect = async (university: SurveyUniversityOption) => {
    if (isBusy) return;

    setWizard((prev) => ({
      ...prev,
      university,
      faculty: null,
      department: null,
    }));
    setFaculties([]);
    setDepartments([]);

    setIsLoadingFaculties(true);
    try {
      const data = await getSurveyFaculties(university.id);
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

  const handleFacultySelect = async (faculty: SurveyFacultyOption) => {
    if (isBusy) return;

    setWizard((prev) => ({
      ...prev,
      faculty,
      department: null,
    }));
    setDepartments([]);

    setIsLoadingDepartments(true);
    try {
      const data = await getSurveyDepartments(faculty.id);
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

  const handleDepartmentSelect = async (department: SurveyDepartmentOption) => {
    if (isBusy || !wizard.gender || !wizard.faculty) return;

    setWizard((prev) => ({ ...prev, department }));
    setIsSubmitting(true);
    try {
      const result = await submitStudentSurvey({
        gender: wizard.gender,
        surveyFacultyId: wizard.faculty.id,
        surveyDepartmentId: department.id,
      });

      if (result.success) {
        toast.success("تم حفظ الاستبيان بنجاح");
        await finishSurvey();
        return;
      }

      if (result.status === 409) {
        toast.info("تم إكمال الاستبيان مسبقاً");
        await finishSurvey();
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

  const renderGenderIcon = (
    gender: SurveyGender | null,
    className: string
  ) => {
    if (gender === "MALE") return <UserIcon className={className} />;
    if (gender === "FEMALE") return <UserCircle className={className} />;
    return null;
  };

  const visibleStepCount = Math.max(2, selectionStep);

  const genderPreviewImages = {
    MALE:
      universities.find((uni) => uni.maleFallbackImageUrl)?.maleFallbackImageUrl ??
      null,
    FEMALE:
      universities.find((uni) => uni.femaleFallbackImageUrl)
        ?.femaleFallbackImageUrl ?? null,
  };

  const renderStepContent = () => {
    if (selectionStep === 1) {
      return (
        <div className="-mt-4">
          <h3 className="mx-auto mb-5 block w-fit text-xl font-bold text-white">
            اختار الجنس
          </h3>
          {/* dir=ltr: left = female, right = male (backend MALE/FEMALE) */}
          <div className="flex w-full items-center justify-center gap-5" dir="ltr">
            {(
              [
                { gender: "FEMALE" as const, Icon: UserCircle, delay: 0.1 },
                { gender: "MALE" as const, Icon: UserIcon, delay: 0.2 },
              ] as const
            ).map(({ gender, Icon, delay }) => {
              const imageUrl = genderPreviewImages[gender];
              return (
                <motion.button
                  key={gender}
                  type="button"
                  onClick={() => handleGenderSelect(gender)}
                  disabled={isBusy}
                  aria-label={gender === "MALE" ? "ذكر" : "أنثى"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay, duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative aspect-square w-[min(10rem,calc(50%-0.625rem))] shrink-0 rounded-full overflow-hidden bg-white/10 hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <Icon className="w-12 h-12 text-white" />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      );
    }

    if (selectionStep === 2 && wizard.gender) {
      return (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white mb-4 text-center">
            اختار جامعتك
          </h3>
          {isLoadingUniversities ? (
            <p className="text-center text-sm text-white/80">جاري التحميل...</p>
          ) : universities.length === 0 ? (
            <p className="text-center text-sm text-white/80">
              لا توجد جامعات متاحة حالياً
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
              {universities.map((uni, index) => {
                const preview = universityPreviewImage(uni, wizard.gender!);
                const isSelected = wizard.university?.id === uni.id;
                return (
                  <motion.button
                    key={uni.id}
                    type="button"
                    layout
                    onClick={() => handleUniversitySelect(uni)}
                    disabled={isBusy}
                    {...listItemTransition(index)}
                    whileHover={{ scale: 1.01, y: -1 }}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl transition-colors text-right disabled:opacity-50",
                      isSelected
                        ? "bg-white text-[#4b154c] border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.35)] scale-[1.02]"
                        : "bg-white/10 hover:bg-white/25 text-white border-2 border-transparent"
                    )}
                  >
                    <Avatar className="w-10 h-10 shrink-0">
                      {preview ? (
                        <AvatarImage
                          src={preview}
                          alt=""
                          className="h-full w-full object-contain"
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
                    <span className="font-medium text-sm flex-1">{uni.name}</span>
                  </motion.button>
                );
              })}
            </div>
          )}
          {isLoadingFaculties && (
            <p className="text-center text-sm text-white/80">جاري التحميل...</p>
          )}
        </div>
      );
    }

    if (selectionStep === 3) {
      return (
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
              {faculties.map((faculty, index) => {
                const isSelected = wizard.faculty?.id === faculty.id;
                return (
                  <motion.button
                    key={faculty.id}
                    type="button"
                    layout
                    onClick={() => handleFacultySelect(faculty)}
                    disabled={isBusy}
                    {...listItemTransition(index)}
                    whileHover={{ scale: 1.01, y: -1 }}
                    className={cn(
                      "p-3 rounded-xl transition-colors text-right font-medium text-sm disabled:opacity-50",
                      isSelected
                        ? "bg-white text-[#4b154c] border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.35)] scale-[1.02]"
                        : "bg-white/10 hover:bg-white/25 text-white border-2 border-transparent"
                    )}
                  >
                    {faculty.name}
                  </motion.button>
                );
              })}
            </div>
          )}
          {isLoadingDepartments && (
            <p className="text-center text-sm text-white/80">جاري التحميل...</p>
          )}
        </div>
      );
    }

    if (selectionStep === 4 && wizard.gender && wizard.university) {
      return (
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
              {departments.map((dept, index) => {
                const previewUrl = resolveSurveyCharacterImageUrl({
                  gender: wizard.gender!,
                  departmentMaleImageUrl: dept.maleImageUrl,
                  departmentFemaleImageUrl: dept.femaleImageUrl,
                  maleFallbackImageUrl:
                    wizard.university!.maleFallbackImageUrl,
                  femaleFallbackImageUrl:
                    wizard.university!.femaleFallbackImageUrl,
                });
                const isSelected = wizard.department?.id === dept.id;
                return (
                  <motion.button
                    key={dept.id}
                    type="button"
                    layout
                    onClick={() => handleDepartmentSelect(dept)}
                    disabled={isBusy}
                    {...listItemTransition(index)}
                    whileHover={{ scale: 1.01, y: -1 }}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-xl transition-colors text-right disabled:opacity-50",
                      isSelected
                        ? "bg-white text-[#4b154c] border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.35)] scale-[1.02]"
                        : "bg-white/10 hover:bg-white/25 text-white border-2 border-transparent"
                    )}
                  >
                    <Avatar className="w-12 h-12 shrink-0 border border-white/20">
                      {previewUrl ? (
                        <AvatarImage
                          src={previewUrl}
                          alt=""
                          className="h-full w-full object-contain"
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
                    <span className="font-medium text-sm flex-1">{dept.name}</span>
                  </motion.button>
                );
              })}
            </div>
          )}
          {isSubmitting && (
            <p className="text-center text-sm text-white/80">جاري الحفظ...</p>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes survey-shimmer {
              0% { transform: translateX(-120%) skewX(-12deg); }
              100% { transform: translateX(220%) skewX(-12deg); }
            }
            .survey-shimmer-bar {
              animation: survey-shimmer 3.5s ease-in-out infinite;
            }
          `,
        }}
      />
      <motion.div
        animate={
          successPulse
            ? { scale: [1, 1.02, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <Card
          className="border-0 shadow-lg mb-6 overflow-hidden rounded-2xl relative"
          style={{
            background:
              "linear-gradient(90deg, #4b154c 0%, #7a2056 45%, #a82f5e 100%)",
          }}
        >
          {/* Floating orbs */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10 blur-2xl animate-pulse" />
            <div className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-[#fda04a]/20 blur-2xl animate-pulse [animation-delay:1s]" />
            <div className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl animate-pulse [animation-delay:0.5s]" />
          </div>

          {/* Shimmer sweep */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <div className="survey-shimmer-bar absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <CardContent className="relative px-3 py-6">
            {/* Progress Bar */}
            <div className="mb-6">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-3">
                <motion.div
                  className="h-full bg-white rounded-full"
                  initial={false}
                  animate={{ width: `${(selectionStep / 4) * 100}%` }}
                  transition={{ type: "spring", stiffness: 120, damping: 20 }}
                />
              </div>
              <div className="flex items-start w-full mt-3">
                {STEP_LABELS.slice(0, visibleStepCount).map((label, index) => {
                  const stepNum = index + 1;
                  const isDone = selectionStep > stepNum;
                  const isCurrent = selectionStep === stepNum;
                  const isActive = selectionStep >= stepNum;
                  const connectorFilled = selectionStep >= stepNum;

                  return (
                    <Fragment key={label}>
                      {index > 0 && (
                        <div className="flex flex-1 items-center pt-3.5 px-0.5 min-w-[10px]">
                          <div className="relative h-0.5 w-full rounded-full bg-white/20 overflow-hidden">
                            <motion.div
                              className="absolute inset-y-0 left-0 rounded-full bg-white"
                              initial={false}
                              animate={{ width: connectorFilled ? "100%" : "0%" }}
                              transition={{
                                type: "spring",
                                stiffness: 120,
                                damping: 20,
                              }}
                            />
                          </div>
                        </div>
                      )}
                      <motion.div
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 260,
                          damping: 22,
                        }}
                        className="flex w-[3.25rem] shrink-0 flex-col items-center gap-1 text-center"
                      >
                        <motion.div
                          initial={false}
                          animate={
                            isDone
                              ? { scale: [1, 1.12, 1] }
                              : isCurrent
                                ? { scale: [1, 1.06, 1] }
                                : { scale: 1 }
                          }
                          transition={
                            isCurrent
                              ? {
                                  duration: 2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }
                              : { duration: 0.3 }
                          }
                          className={cn(
                            "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-colors",
                            isActive
                              ? "bg-white text-[#4b154c]"
                              : "bg-white/20 text-white/60",
                            isCurrent &&
                              "ring-2 ring-white/80 shadow-[0_0_12px_rgba(255,255,255,0.5)]"
                          )}
                        >
                          {isDone ? "✓" : stepNum}
                        </motion.div>
                        <span
                          className={cn(
                            "text-[10px] font-medium leading-tight",
                            isActive ? "text-white" : "text-white/60"
                          )}
                        >
                          {label}
                        </span>
                      </motion.div>
                    </Fragment>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={selectionStep} {...stepTransition}>
                {renderStepContent()}
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </motion.div>
    </>
  );
}
