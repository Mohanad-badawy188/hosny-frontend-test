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
}

export function SuggestCourseModal({
  open,
  onOpenChange,
}: SuggestCourseModalProps) {
  const [courseName, setCourseName] = useState("");
  const [university, setUniversity] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const trimmedCourseName = courseName.trim();
  const trimmedUniversity = university.trim();
  const canSubmit =
    !isSubmitting && trimmedCourseName.length > 0 && trimmedUniversity.length > 0;

  const resetForm = () => {
    setCourseName("");
    setUniversity("");
    setFieldErrors({});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const nextErrors: FieldErrors = {};
    if (!trimmedCourseName) nextErrors.courseName = "يرجى إدخال اسم المادة";
    if (!trimmedUniversity) nextErrors.university = "يرجى إدخال الجامعة";

    if (nextErrors.courseName || nextErrors.university) {
      setFieldErrors(nextErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await submitCourseSuggestion({
        courseName: trimmedCourseName,
        university: trimmedUniversity,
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
            لم تجد المادة التي تبحث عنها؟ أخبرنا باسم المادة والجامعة وسنعمل على
            إضافتها.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4 text-right">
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
                if (fieldErrors.courseName)
                  setFieldErrors((prev) => ({ ...prev, courseName: undefined }));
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
                if (fieldErrors.university)
                  setFieldErrors((prev) => ({ ...prev, university: undefined }));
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
