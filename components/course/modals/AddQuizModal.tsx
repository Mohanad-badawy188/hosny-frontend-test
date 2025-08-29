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
import SimplifiedQuizInfoStep from "./SimplifiedQuizInfoStep";
import ComprehensiveQuestionStep from "./comprehensive-question-step";
import { SettingsStep } from "./settings-step";
import { QuizSteps } from "./quiz-steps";
import { toast } from "react-toastify";
import { Quiz, QuizQuestion } from "@/types/course";
import {
  createQuizLesson,
  CreateQuizLessonData,
} from "@/server-actions/teacher";

interface AddQuizModalProps {
  show: boolean;
  onClose: () => void;
  moduleId: string;
  refetchCourse: () => void;
}

export type QuizStep = "info" | "question" | "settings";

export interface QuizFormData {
  title: string;
  description: string;
  timeLimit?: number;
  isPreview: boolean;
  passingScore?: number;
  allowRetakes: boolean;
  maxAttempts?: number;
  shuffleQuestions: boolean;
  shuffleAnswers: boolean;
  showResults: boolean;
  showCorrectAnswers: boolean;
  questions: QuizQuestion[];
}

export default function AddQuizModal({
  show,
  onClose,
  moduleId,
  refetchCourse,
}: AddQuizModalProps) {
  const [currentStep, setCurrentStep] = useState<QuizStep>("info");
  const [quizData, setQuizData] = useState<QuizFormData>({
    title: "",
    description: "",
    timeLimit: 30,
    isPreview: false,
    passingScore: 70,
    allowRetakes: true,
    maxAttempts: 3,
    shuffleQuestions: false,
    shuffleAnswers: false,
    showResults: true,
    showCorrectAnswers: true,
    questions: [],
  });

  const handleClose = () => {
    onClose();
    setCurrentStep("info");
    setQuizData({
      title: "",
      description: "",
      timeLimit: 30,
      isPreview: false,
      passingScore: 70,
      allowRetakes: true,
      maxAttempts: 3,
      shuffleQuestions: false,
      shuffleAnswers: false,
      showResults: true,
      showCorrectAnswers: true,
      questions: [],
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
      return quizData.title.trim() !== "";
    }
    if (currentStep === "question") {
      return quizData.questions.length > 0;
    }
    return true;
  };

  const handleSubmit = async () => {
    try {
      // Calculate total duration based on questions and time limit
      const calculatedDuration = Math.max(
        quizData.timeLimit || 30,
        quizData.questions.length * 2 // 2 minutes per question minimum
      );

      // Prepare the quiz lesson data
      const lessonPayload: CreateQuizLessonData = {
        title: quizData.title,
        description: quizData.description,
        type: "QUIZ",
        isPreview: quizData.isPreview,
        order: `${Date.now()}`, // Simple ordering for now
        duration: calculatedDuration,
        quiz: {
          title: quizData.title,
          description: quizData.description,
          timeLimit: quizData.timeLimit,
          passingScore: quizData.passingScore,
          allowRetakes: quizData.allowRetakes,
          maxAttempts: quizData.maxAttempts,
          shuffleQuestions: quizData.shuffleQuestions,
          shuffleAnswers: quizData.shuffleAnswers,
          showResults: quizData.showResults,
          showCorrectAnswers: quizData.showCorrectAnswers,
          questions: quizData.questions.map((question) => ({
            type: question.type,
            order: question.order,
            points: question.points,
            questionContentType: question.questionContentType,
            questionText: question.questionText,
            questionImage: question.questionImage,
            questionAudio: question.questionAudio,
            questionVideo: question.questionVideo,
            questionHtml: question.questionHtml,
            caseSensitive: question.caseSensitive,
            exactMatch: question.exactMatch,
            allowMultiple: question.allowMultiple,
            scaleMin: question.scaleMin,
            scaleMax: question.scaleMax,
            scaleStep: question.scaleStep,
            minValue: question.minValue,
            maxValue: question.maxValue,
            explanation: question.explanation,
            feedback: question.feedback,
            options: question.options.map((option) => ({
              order: option.order,
              optionContentType: option.optionContentType,
              optionText: option.optionText,
              optionImage: option.optionImage,
              optionAudio: option.optionAudio,
              optionVideo: option.optionVideo,
              isCorrect: option.isCorrect,
              feedback: option.feedback,
              matchingPair: option.matchingPair,
              correctPosition: option.correctPosition,
              category: option.category,
            })),
          })),
        },
      };

      await createQuizLesson(moduleId, lessonPayload);

      toast.success("تم إنشاء اختبار الدرس بنجاح");
      handleClose();
      refetchCourse();
    } catch (error: any) {
      console.error("Error creating quiz lesson:", error);
      toast.error(error.message || "حدث خطأ أثناء إنشاء الاختبار");
    }
  };

  if (!show) return null;

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-6xl h-[95vh] max-h-[800px] overflow-hidden p-0 bg-white border border-gray-200 shadow-lg flex flex-col">
        <DialogHeader className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3 bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900">
              إنشاء درس اختبار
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
                <SimplifiedQuizInfoStep
                  quizData={quizData}
                  setQuizData={setQuizData}
                />
              )}
              {currentStep === "question" && (
                <ComprehensiveQuestionStep
                  quizData={quizData}
                  setQuizData={setQuizData}
                />
              )}
              {currentStep === "settings" && (
                <SettingsStep quizData={quizData} setQuizData={setQuizData} />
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
                إنشاء درس الاختبار
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
