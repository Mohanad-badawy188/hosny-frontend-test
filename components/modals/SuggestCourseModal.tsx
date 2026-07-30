"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { submitCourseSuggestion } from "@/server-actions/course-suggestions";

interface SuggestCourseModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface FieldErrors {
  courseName?: string;
  university?: string;
  studentName?: string;
  studentNumber?: string;
  courseCode?: string;
}

export function SuggestCourseModal({
  open,
  onOpenChange,
}: SuggestCourseModalProps) {
  const [courseName, setCourseName] = useState("");
  const [university, setUniversity] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentNumber, setStudentNumber] = useState("");
  const [courseCode, setCourseCode] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const MAX_FIELD_LENGTH = 200;
  const trimmedCourseName = courseName.trim();
  const trimmedUniversity = university.trim();
  const trimmedStudentName = studentName.trim();
  const trimmedStudentNumber = studentNumber.trim();
  const trimmedCourseCode = courseCode.trim();
  const fieldsWithinLimit =
    trimmedCourseName.length <= MAX_FIELD_LENGTH &&
    trimmedUniversity.length <= MAX_FIELD_LENGTH &&
    trimmedStudentName.length <= MAX_FIELD_LENGTH &&
    trimmedStudentNumber.length <= MAX_FIELD_LENGTH &&
    trimmedCourseCode.length <= MAX_FIELD_LENGTH;
  const canSubmit =
    !isSubmitting &&
    trimmedCourseName.length > 0 &&
    trimmedUniversity.length > 0 &&
    trimmedStudentName.length > 0 &&
    trimmedStudentNumber.length > 0 &&
    trimmedCourseCode.length > 0 &&
    fieldsWithinLimit;

  const resetForm = () => {
    setCourseName("");
    setUniversity("");
    setStudentName("");
    setStudentNumber("");
    setCourseCode("");
    setFieldErrors({});
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      return { ...prev, [field]: undefined };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const tooLong = `يجب ألا يتجاوز كل حقل ${MAX_FIELD_LENGTH} حرفاً`;
    const nextErrors: FieldErrors = {};
    if (!trimmedCourseName) nextErrors.courseName = "يرجى إدخال اسم المادة";
    else if (trimmedCourseName.length > MAX_FIELD_LENGTH)
      nextErrors.courseName = tooLong;
    if (!trimmedUniversity) nextErrors.university = "يرجى إدخال الجامعة";
    else if (trimmedUniversity.length > MAX_FIELD_LENGTH)
      nextErrors.university = tooLong;
    if (!trimmedStudentName) nextErrors.studentName = "يرجى إدخال اسم الطالب";
    else if (trimmedStudentName.length > MAX_FIELD_LENGTH)
      nextErrors.studentName = tooLong;
    if (!trimmedStudentNumber)
      nextErrors.studentNumber = "يرجى إدخال رقم الطالب";
    else if (trimmedStudentNumber.length > MAX_FIELD_LENGTH)
      nextErrors.studentNumber = tooLong;
    if (!trimmedCourseCode) nextErrors.courseCode = "يرجى إدخال رمز المادة";
    else if (trimmedCourseCode.length > MAX_FIELD_LENGTH)
      nextErrors.courseCode = tooLong;

    if (
      nextErrors.courseName ||
      nextErrors.university ||
      nextErrors.studentName ||
      nextErrors.studentNumber ||
      nextErrors.courseCode
    ) {
      setFieldErrors(nextErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await submitCourseSuggestion({
        courseName: trimmedCourseName,
        university: trimmedUniversity,
        studentName: trimmedStudentName,
        studentNumber: trimmedStudentNumber,
        courseCode: trimmedCourseCode,
      });

      if (result.success) {
        toast.success(result.message, {
          position: "top-right",
          autoClose: 3000,
        });
        resetForm();
        onOpenChange(false);
        return;
      }

      if (result.status === 400) {
        setFieldErrors({
          courseName: result.error,
          university: result.error,
          studentName: result.error,
          studentNumber: result.error,
          courseCode: result.error,
        });
      }

      toast.error(result.error || "حدث خطأ أثناء إرسال الاقتراح", {
        position: "top-right",
        autoClose: 3000,
      });
    } catch (error) {
      toast.error("حدث خطأ أثناء إرسال الاقتراح", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-md [&>button]:left-4 [&>button]:right-auto"
        dir="rtl"
      >
        <DialogHeader className="text-right sm:text-right">
          <DialogTitle className="text-2xl font-bold text-right text-gray-900 dark:text-zinc-100">
            اقترح مادة
          </DialogTitle>
          <DialogDescription className="mt-2 text-right text-base text-gray-600 dark:text-zinc-300">
            لم تجد المادة التي تبحث عنها؟ أخبرنا باسمك ورقم الطالب واسم المادة
            ورمزها والجامعة وسنعمل على إضافتها.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4 text-right">
          <div className="flex flex-col gap-2">
            <Label
              htmlFor="suggest-student-name"
              className="text-right text-gray-800 dark:text-zinc-200"
            >
              اسم الطالب
            </Label>
            <Input
              id="suggest-student-name"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                clearFieldError("studentName");
              }}
              placeholder="مثال: أحمد محمد"
              disabled={isSubmitting}
              maxLength={200}
              required
              dir="rtl"
              className="text-right"
            />
            {fieldErrors.studentName ? (
              <p className="text-right text-sm text-red-600 dark:text-red-400">
                {fieldErrors.studentName}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="suggest-student-number"
              className="text-right text-gray-800 dark:text-zinc-200"
            >
              رقم الطالب
            </Label>
            <Input
              id="suggest-student-number"
              value={studentNumber}
              onChange={(e) => {
                setStudentNumber(e.target.value);
                clearFieldError("studentNumber");
              }}
              placeholder="مثال: 441234567"
              disabled={isSubmitting}
              maxLength={200}
              required
              dir="rtl"
              className="text-right"
            />
            {fieldErrors.studentNumber ? (
              <p className="text-right text-sm text-red-600 dark:text-red-400">
                {fieldErrors.studentNumber}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="suggest-course-name"
              className="text-right text-gray-800 dark:text-zinc-200"
            >
              اسم المادة
            </Label>
            <Input
              id="suggest-course-name"
              value={courseName}
              onChange={(e) => {
                setCourseName(e.target.value);
                clearFieldError("courseName");
              }}
              placeholder="مثال: التحليل الرياضي"
              disabled={isSubmitting}
              maxLength={200}
              required
              dir="rtl"
              className="text-right"
            />
            {fieldErrors.courseName ? (
              <p className="text-right text-sm text-red-600 dark:text-red-400">
                {fieldErrors.courseName}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="suggest-course-code"
              className="text-right text-gray-800 dark:text-zinc-200"
            >
              رمز المادة
            </Label>
            <Input
              id="suggest-course-code"
              value={courseCode}
              onChange={(e) => {
                setCourseCode(e.target.value);
                clearFieldError("courseCode");
              }}
              placeholder="مثال: MATH101"
              disabled={isSubmitting}
              maxLength={200}
              required
              dir="ltr"
              className="text-left"
            />
            {fieldErrors.courseCode ? (
              <p className="text-right text-sm text-red-600 dark:text-red-400">
                {fieldErrors.courseCode}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <Label
              htmlFor="suggest-university"
              className="text-right text-gray-800 dark:text-zinc-200"
            >
              الجامعة
            </Label>
            <Input
              id="suggest-university"
              value={university}
              onChange={(e) => {
                setUniversity(e.target.value);
                clearFieldError("university");
              }}
              placeholder="مثال: جامعة الملك سعود"
              disabled={isSubmitting}
              maxLength={200}
              required
              dir="rtl"
              className="text-right"
            />
            {fieldErrors.university ? (
              <p className="text-right text-sm text-red-600 dark:text-red-400">
                {fieldErrors.university}
              </p>
            ) : null}
          </div>

          <div className="mt-2 flex flex-col gap-3">
            <Button
              type="submit"
              disabled={!canSubmit}
              className="w-full bg-[#873b6f] font-semibold text-white hover:bg-[#6e2f5a] hover:opacity-100"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  جاري الإرسال...
                </span>
              ) : (
                "إرسال الاقتراح"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
