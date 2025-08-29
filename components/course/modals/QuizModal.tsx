"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { QuizInfoStep } from "./quiz-info-step";
import { QuestionStep } from "./question-step";
import { SettingsStep } from "./settings-step";
import { QuizSteps } from "./quiz-steps";
import { toast } from "react-toastify";

interface QuizModalProps {
  show: boolean;
  onClose: () => void;
  courseId: string;
  refetchCourse: () => void;
}

export type QuizStep = "info" | "question" | "settings";

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  settings: QuizSettings;
}

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  image?: string;
  points: number;
  matchingPairs?: { left: string; right: string }[];
}

export type QuestionType =
  | "true-false"
  | "single-choice"
  | "multiple-choice"
  | "fill-blanks"
  | "short-answer"
  | "open-ended"
  | "matching";

export interface QuizSettings {
  timeLimit?: number;
  attempts: number;
  showResults: boolean;
  randomizeQuestions: boolean;
}

export default function QuizModal({
  show,
  onClose,
  courseId,
  refetchCourse,
}: QuizModalProps) {
  const [currentStep, setCurrentStep] = useState<QuizStep>("info");
  const [quiz, setQuiz] = useState<Quiz>({
    id: "",
    title: "",
    description: "",
    questions: [],
    settings: {
      attempts: 1,
      showResults: true,
      randomizeQuestions: false,
    },
  });

  const handleClose = () => {
    onClose();
    setCurrentStep("info");
    setQuiz({
      id: "",
      title: "",
      description: "",
      questions: [],
      settings: {
        attempts: 1,
        showResults: true,
        randomizeQuestions: false,
      },
    });
  };

  const handleBack = () => {
    if (currentStep === "question") {
      setCurrentStep("info");
    } else if (currentStep === "settings") {
      setCurrentStep("question");
    }
  };

  const handleNext = () => {
    if (currentStep === "info") {
      setCurrentStep("question");
    } else if (currentStep === "question") {
      setCurrentStep("settings");
    }
  };

  const canGoNext = () => {
    if (currentStep === "info") {
      return quiz.title.trim() !== "";
    }
    if (currentStep === "question") {
      return quiz.questions.length > 0;
    }
    return true;
  };

  const handleSubmit = async () => {
    try {
      // TODO: Implement API call to save quiz
      // const response = await createQuiz({
      //   courseId,
      //   title: quiz.title,
      //   description: quiz.description,
      //   questions: quiz.questions,
      //   settings: quiz.settings
      // });

      toast.success("تم إنشاء الاختبار بنجاح");
      handleClose();
      refetchCourse();
    } catch (error) {
      console.error("Error creating quiz:", error);
      toast.error("حدث خطأ أثناء إنشاء الاختبار");
    }
  };

  if (!show) return null;

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-6xl h-[95vh] max-h-[800px] overflow-hidden p-0 bg-white border border-gray-200 shadow-lg flex flex-col">
        <DialogHeader className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3 bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900">
              اختبار جديد
            </DialogTitle>
          </div>
          <div className="mt-2 sm:mt-3">
            <QuizSteps currentStep={currentStep} />
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto min-h-0">
          <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
            {currentStep !== "info" && (
              <Button
                variant="ghost"
                onClick={handleBack}
                className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3 text-gray-700 hover:bg-gray-100 font-medium text-sm sm:text-base px-3 sm:px-4 py-2 sm:py-3 rounded-lg"
              >
                <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                رجوع
              </Button>
            )}

            <div className="space-y-4 sm:space-y-6">
              {currentStep === "info" && (
                <QuizInfoStep quiz={quiz} setQuiz={setQuiz} />
              )}
              {currentStep === "question" && (
                <QuestionStep quiz={quiz} setQuiz={setQuiz} />
              )}
              {currentStep === "settings" && (
                <SettingsStep quiz={quiz} setQuiz={setQuiz} />
              )}
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-6 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 flex-shrink-0">
          <Button
            variant="outline"
            onClick={handleClose}
            className="w-full sm:w-auto border border-gray-300 text-gray-700 hover:bg-gray-100 font-medium px-6 sm:px-8 py-2 sm:py-3 rounded-lg bg-white text-sm sm:text-base"
          >
            إلغاء
          </Button>

          <div className="flex gap-3 sm:gap-4 w-full sm:w-auto">
            {currentStep !== "settings" && (
              <Button
                onClick={handleNext}
                disabled={!canGoNext()}
                className="flex-1 sm:flex-none bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white font-medium px-6 sm:px-10 py-2 sm:py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                التالي
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            )}

            {currentStep === "settings" && (
              <Button
                onClick={handleSubmit}
                className="flex-1 sm:flex-none bg-gradient-to-r from-[#c44c6b] to-[#c44c6b] hover:from-[#c44c6b] hover:to-[#c44c6b] text-white font-medium px-6 sm:px-10 py-2 sm:py-3 rounded-lg text-sm sm:text-base"
              >
                إنشاء الاختبار
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
