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
import {
  Quiz,
  QuizQuestion,
  QuestionOption,
  QuestionType,
  QuestionContentType,
  OptionContentType,
} from "@/types/course";
import {
  createQuizLesson,
  CreateQuizLessonData,
  createGenericLesson,
} from "@/server-actions/teacher";

// Extended interfaces for editor with file support
interface QuizQuestionWithFiles extends QuizQuestion {
  questionImageFile?: File;
  options: QuestionOptionWithFiles[];
}

interface QuestionOptionWithFiles extends QuestionOption {
  optionImageFile?: File;
}

// S3 Image Uploader class for quiz questions
class QuizImageUploader {
  private baseUrl: string;
  private authToken: string;

  constructor(baseUrl: string, authToken: string) {
    this.baseUrl = baseUrl;
    this.authToken = authToken;
  }

  async uploadImage(file: File): Promise<string> {
    try {
      // Step 1: Generate signed URL
      const { signedUrl, s3Key } = await this.generateSignedUrl(file);

      // Step 2: Upload image directly to S3
      await this.uploadToS3(signedUrl, file);

      // Step 3: Return S3 URL

      return s3Key;
    } catch (error) {
      throw error;
    }
  }

  private async generateSignedUrl(file: File) {
    const response = await fetch(
      `${this.baseUrl}/teacher/quiz-images/signed-url`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.authToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fileName: file.name,
          contentType: file.type,
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || "Failed to generate signed URL");
    }

    return response.json();
  }

  private async uploadToS3(signedUrl: string, file: File): Promise<void> {
    const response = await fetch(signedUrl, {
      method: "PUT",
      body: file,
      headers: {
        "Content-Type": file.type,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to upload image to S3");
    }
  }
}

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
  order?: number;
  notes?: string;
  timeLimit?: number;
  isPreview: boolean;
  passingScore?: number;
  allowRetakes: boolean;
  maxAttempts?: number;
  shuffleQuestions: boolean;
  shuffleAnswers: boolean;
  showResults: boolean;
  showCorrectAnswers: boolean;
  questions: QuizQuestionWithFiles[];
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
    order: 1,
    notes: "",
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
      order: 1,
      notes: "",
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

  // Helper function to get auth token
  const getAuthToken = () => {
    const cookies = document.cookie.split(";");
    const tokenCookie = cookies.find((cookie) =>
      cookie.trim().startsWith("token=")
    );
    return tokenCookie ? tokenCookie.split("=")[1] : null;
  };

  // Helper function to upload all images to S3
  const uploadAllImages = async (
    questions: QuizQuestionWithFiles[]
  ): Promise<QuizQuestion[]> => {
    const token = getAuthToken();
    if (!token) {
      throw new Error("Authentication required");
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
    const uploader = new QuizImageUploader(baseUrl, token);

    const updatedQuestions = await Promise.all(
      questions.map(async (question) => {
        let updatedQuestion = { ...question };

        // Upload question image if it's a blob URL
        if (
          updatedQuestion.questionImage &&
          updatedQuestion.questionImage.startsWith("blob:")
        ) {
          try {
            // Get the file from questionImageFile
            if (question.questionImageFile) {
              const s3Url = await uploader.uploadImage(
                question.questionImageFile
              );
              updatedQuestion.questionImage = s3Url;
            }
          } catch (error) {
            console.error("Error uploading question image:", error);
            throw new Error(`فشل في رفع صورة السؤال: ${question.questionText}`);
          }
        }

        // Upload option images if they're blob URLs
        if (updatedQuestion.options && updatedQuestion.options.length > 0) {
          updatedQuestion.options = await Promise.all(
            updatedQuestion.options.map(async (option) => {
              let updatedOption = { ...option };

              if (
                updatedOption.optionImage &&
                updatedOption.optionImage.startsWith("blob:")
              ) {
                try {
                  // Get the file from optionImageFile
                  if (option.optionImageFile) {
                    const s3Url = await uploader.uploadImage(
                      option.optionImageFile
                    );
                    updatedOption.optionImage = s3Url;
                  }
                } catch (error) {
                  console.error("Error uploading option image:", error);
                  throw new Error(
                    `فشل في رفع صورة خيار في السؤال: ${question.questionText}`
                  );
                }
              }

              return updatedOption;
            })
          );
        }

        return updatedQuestion;
      })
    );

    return updatedQuestions;
  };

  const handleSubmit = async () => {
    try {
      // Validate quiz data
      if (!quizData.title.trim()) {
        toast.error("عنوان الاختبار مطلوب");
        return;
      }

      if (quizData.questions.length === 0) {
        toast.error("يجب إضافة سؤال واحد على الأقل");
        return;
      }

      // Upload all images to S3 before submitting
      toast.info("جاري رفع الصور...");
      const questionsWithS3Images = await uploadAllImages(quizData.questions);

      // Validate each question
      for (const question of questionsWithS3Images) {
        // Validate question content based on content type
        if (
          question.questionContentType === QuestionContentType.TEXT &&
          !question.questionText?.trim()
        ) {
          toast.error("نص السؤال مطلوب لجميع الأسئلة");
          return;
        }

        if (
          question.questionContentType === QuestionContentType.IMAGE &&
          !question.questionImage?.trim()
        ) {
          toast.error("صورة السؤال مطلوبة");
          return;
        }

        if (!question.options || question.options.length === 0) {
          toast.error("يجب إضافة خيارات لجميع الأسئلة");
          return;
        }

        // Validate based on question type
        const correctOptions = question.options.filter((opt) => opt.isCorrect);

        if (
          question.type === QuestionType.MULTIPLE_CHOICE &&
          correctOptions.length !== 1
        ) {
          toast.error(
            "سؤال الاختيار من متعدد يجب أن يحتوي على إجابة صحيحة واحدة فقط"
          );
          return;
        }

        if (
          question.type === QuestionType.MULTIPLE_SELECT &&
          correctOptions.length < 2
        ) {
          toast.error(
            "سؤال الاختيار المتعدد يجب أن يحتوي على إجابتين صحيحتين على الأقل"
          );
          return;
        }

        if (
          question.type === QuestionType.TRUE_FALSE &&
          (question.options.length !== 2 || correctOptions.length !== 1)
        ) {
          toast.error(
            "سؤال صح أم خطأ يجب أن يحتوي على خيارين وإجابة صحيحة واحدة"
          );
          return;
        }

        if (
          question.type === QuestionType.FILL_IN_THE_BLANK &&
          correctOptions.length === 0
        ) {
          toast.error(
            "سؤال املأ الفراغات يجب أن يحتوي على إجابة صحيحة واحدة على الأقل"
          );
          return;
        }
      }

      // Transform questions to match API format (using S3 uploaded images)
      const transformedQuestions = questionsWithS3Images.map(
        (question, index) => {
          const transformedQuestion: any = {
            type: question.type,
            order: index + 1,
            points: question.points || 1,
            questionContentType: question.questionContentType,
            questionText: question.questionText,
            questionImage: question.questionImage,
            isRequired: true,
            explanation: question.explanation,
          };

          // Add type-specific properties
          if (question.type === QuestionType.MULTIPLE_SELECT) {
            transformedQuestion.allowMultiple = true;
          }

          if (question.type === QuestionType.FILL_IN_THE_BLANK) {
            transformedQuestion.caseSensitive = question.caseSensitive || false;
            transformedQuestion.exactMatch = question.exactMatch || false;
          }

          // Transform options
          transformedQuestion.options = question.options.map(
            (option, optIndex) => ({
              order: optIndex + 1,
              optionContentType:
                option.optionContentType || OptionContentType.TEXT,
              optionText: option.optionText,
              optionImage: option.optionImage,
              isCorrect: option.isCorrect,
              points: option.points,
              feedback: option.feedback,
            })
          );

          return transformedQuestion;
        }
      );

      // Prepare the quiz lesson data according to API specification
      const quizLessonData = {
        title: quizData.title,
        description: quizData.description,
        type: "QUIZ",
        order: quizData.order || 1,
        duration: quizData.timeLimit || 30,
        isPreview: quizData.isPreview,
        notes: quizData.notes,
        quiz: {
          timeLimit: quizData.timeLimit,
          passingScore: quizData.passingScore,
          allowRetakes: quizData.allowRetakes,
          maxAttempts: quizData.maxAttempts,
          shuffleQuestions: quizData.shuffleQuestions,
          shuffleAnswers: quizData.shuffleAnswers,
          showResults: quizData.showResults,
          showCorrectAnswers: quizData.showCorrectAnswers,
          questions: transformedQuestions,
        },
      };
      console.log("quizLessonData", quizLessonData);

      // Create the quiz lesson using the generic lesson creation function
      await createGenericLesson(moduleId, quizLessonData);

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
      <DialogContent className="w-[95vw] max-w-6xl h-[95vh] max-h-[1000px] overflow-hidden p-0 bg-white border border-gray-200 shadow-lg flex flex-col">
        <DialogHeader className="px-4 sm:px-6 lg:px-8 py-2 sm:py-3 bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center justify-between"></div>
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
