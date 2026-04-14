"use client";

import { useState, useEffect } from "react";
import { X, Clock, Eye, HelpCircle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Lesson } from "@/types/course";
import { QuizTakingInterface } from "@/components/student/quiz-taking-interface";

interface QuizPreviewModalProps {
  show: boolean;
  onClose: () => void;
  lesson: Lesson | null;
}

export default function QuizPreviewModal({
  show,
  onClose,
  lesson,
}: QuizPreviewModalProps) {
  const [quiz, setQuiz] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isTakingQuiz, setIsTakingQuiz] = useState(false);

  useEffect(() => {
    if (show && lesson && lesson.type === "QUIZ") {
      if (lesson.quiz) {
        setQuiz(lesson.quiz);
        setError(null);
      } else {
        setQuiz(null);
        setError("لا يوجد اختبار متاح");
      }
    } else {
      setQuiz(null);
      setError(null);
    }
  }, [show, lesson]);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.floor(minutes % 60);
    if (hours > 0) {
      return `${hours}س ${mins}د`;
    }
    return `${mins}د`;
  };

  const getQuestionTypeText = (type: string) => {
    const types: { [key: string]: string } = {
      MULTIPLE_CHOICE: "اختيار من متعدد",
      MULTIPLE_SELECT: "اختيار متعدد",
      TRUE_FALSE: "صحيح/خطأ",
      FILL_IN_THE_BLANK: "ملء الفراغ",
      SHORT_ANSWER: "إجابة قصيرة",
      LONG_ANSWER: "إجابة طويلة",
    };
    return types[type] || type;
  };

  const handleStartQuiz = () => {
    setIsTakingQuiz(true);
  };

  const handleQuizComplete = () => {
    setIsTakingQuiz(false);
  };

  const handleQuizExit = () => {
    setIsTakingQuiz(false);
  };

  // Convert quiz data to the format expected by QuizTakingInterface
  const convertQuizForTaking = (quizData: any) => {
    return {
      id: quizData.id,
      title: lesson?.title || "اختبار",
      description: lesson?.description || "",
      timeLimit: quizData.timeLimit,
      totalQuestions: quizData.questions?.length || 0,
      totalPoints:
        quizData.questions?.reduce(
          (sum: number, q: any) => sum + (q.points || 0),
          0
        ) || 0,
    };
  };

  // Convert quiz questions to the format expected by QuizTakingInterface
  const convertQuestionsForTaking = (quizData: any) => {
    if (!quizData.questions) return [];

    return quizData.questions.map((question: any) => {
      // Map question types from API format to QuizTakingInterface format
      const typeMapping: { [key: string]: string } = {
        MULTIPLE_CHOICE: "single-choice",
        MULTIPLE_SELECT: "multiple-choice",
        TRUE_FALSE: "true-false",
        FILL_IN_THE_BLANK: "fill-blanks",
        SHORT_ANSWER: "short-answer",
        LONG_ANSWER: "open-ended",
      };

      return {
        id: question.id,
        questionText: question.questionText || "",
        questionType: typeMapping[question.type] || "single-choice",
        points: question.points || 1,
        options:
          question.options?.map((opt: any) => opt.optionText || "") || [],
        imageUrl: question.questionImage || undefined,
      };
    });
  };

  if (!lesson) return null;

  return (
    <Dialog open={show} onOpenChange={onClose}>
      <DialogContent
        closeButton={false}
        className="max-w-4xl w-full h-[80vh] p-0 dark:border-zinc-700 dark:bg-zinc-900"
        dir="rtl"
      >
        {isTakingQuiz ? (
          // Quiz Taking Interface
          <div className="h-full">
            <QuizTakingInterface
              quiz={convertQuizForTaking(quiz)}
              questions={convertQuestionsForTaking(quiz)}
              onComplete={handleQuizComplete}
              onExit={handleQuizExit}
            />
          </div>
        ) : (
          // Quiz Preview Interface
          <>
            <DialogHeader className="p-6 pb-0" dir="rtl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#c44c6b] to-[#ad445f] text-white rounded-full flex items-center justify-center">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <DialogTitle className="text-xl font-bold text-gray-900 text-right dark:text-zinc-100">
                      معاينة الاختبار
                    </DialogTitle>
                    <p className="text-sm text-gray-600 text-right dark:text-zinc-400">
                      {lesson.title}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-zinc-800"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </DialogHeader>

            <div className="flex-1 p-6 pt-0 overflow-y-auto">
              {error ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <XCircle className="w-8 h-8 text-red-500" />
                    </div>
                    <p className="text-gray-600 text-sm mb-2 dark:text-zinc-400">{error}</p>
                  </div>
                </div>
              ) : quiz ? (
                <div className="space-y-6">
                  {/* Quiz Info */}
                  <div className="bg-gray-50 rounded-lg p-4 dark:bg-zinc-800/80">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg mb-2 text-right dark:text-zinc-100">
                          {lesson.title}
                        </h3>
                        <p className="text-gray-700 text-sm leading-relaxed mb-3 text-right dark:text-zinc-300">
                          {lesson.description}
                        </p>
                        {lesson.notes && (
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3 dark:bg-blue-950/40 dark:border-blue-800">
                            <p className="text-blue-800 text-sm leading-relaxed text-right dark:text-blue-200">
                              <strong>ملاحظات:</strong> {lesson.notes}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quiz Stats */}
                    <div className="flex items-center space-x-4 space-x-reverse text-sm text-gray-600 dark:text-zinc-400">
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <Clock className="w-4 h-4" />
                        <span>{formatDuration(lesson.duration)}</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <HelpCircle className="w-4 h-4" />
                        <span>{quiz.questions?.length || 0} أسئلة</span>
                      </div>
                      <div className="flex items-center space-x-1 space-x-reverse">
                        <Eye className="w-4 h-4" />
                        <span>معاينة مجانية</span>
                      </div>
                    </div>
                  </div>

                  {/* Quiz Settings */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4 dark:bg-zinc-900 dark:border-zinc-700">
                    <h4 className="font-semibold text-gray-900 mb-3 text-right dark:text-zinc-100">
                      إعدادات الاختبار
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {quiz.passingScore && (
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <CheckCircle className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-700 dark:text-zinc-300">
                            النجاح: {quiz.passingScore}%
                          </span>
                        </div>
                      )}
                      <div className="flex items-center space-x-2 space-x-reverse">
                        <span className="text-sm text-gray-700 dark:text-zinc-300">
                          إعادة المحاولة:{" "}
                          {quiz.allowRetakes ? "مسموح" : "غير مسموح"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Questions Preview */}
                  {quiz.questions && quiz.questions.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-900 text-right dark:text-zinc-100">
                        عينة من الأسئلة
                      </h4>
                      <div className="space-y-3">
                        {quiz.questions
                          .slice(0, 3)
                          .map((question: any, index: number) => (
                            <div
                              dir="rtl"
                              key={question.id}
                              className="bg-white border border-gray-200 rounded-lg p-4 dark:bg-zinc-900 dark:border-zinc-700"
                            >
                              <div className="flex items-start space-x-3 space-x-reverse">
                                <div className="w-6 h-6 bg-[#c44c6b] text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0">
                                  {index + 1}
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 space-x-reverse mb-2">
                                    <Badge
                                      variant="outline"
                                      className="text-xs"
                                    >
                                      {getQuestionTypeText(question.type)}
                                    </Badge>
                                    {question.points && (
                                      <Badge
                                        variant="secondary"
                                        className="text-xs"
                                      >
                                        {question.points} نقطة
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-900 leading-relaxed text-right mb-2 dark:text-zinc-100">
                                    {question.questionText}
                                  </p>
                                  {question.options &&
                                  question.options.length > 0 ? (
                                    <div className="space-y-1">
                                      {question.options
                                        .slice(0, 4)
                                        .map(
                                          (option: any, optIndex: number) => (
                                            <div
                                              key={option.id}
                                              className="flex items-center space-x-2 space-x-reverse text-xs text-gray-600 dark:text-zinc-400"
                                            >
                                              <div className="w-4 h-4 border border-gray-300 rounded flex items-center justify-center dark:border-zinc-600">
                                                {option.isCorrect && (
                                                  <CheckCircle className="w-3 h-3 text-green-500" />
                                                )}
                                              </div>
                                              <span>{option.optionText}</span>
                                            </div>
                                          )
                                        )}
                                      {question.options.length > 4 && (
                                        <p className="text-xs text-gray-500 text-right dark:text-zinc-500">
                                          +{question.options.length - 4} خيارات
                                          أخرى
                                        </p>
                                      )}
                                    </div>
                                  ) : (
                                    <div className="text-xs text-gray-500 text-right dark:text-zinc-500">
                                      {question.type === "TRUE_FALSE"
                                        ? "سؤال صحيح/خطأ"
                                        : "لا توجد خيارات متاحة"}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        {quiz.questions.length > 3 && (
                          <div className="text-center">
                            <p className="text-sm text-gray-500 dark:text-zinc-500">
                              +{quiz.questions.length - 3} أسئلة أخرى
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-64">
                  <p className="text-gray-500 text-sm dark:text-zinc-500">لا يوجد اختبار متاح</p>
                </div>
              )}

              {/* Start Quiz Button */}
              <div className="mt-6 flex justify-center">
                <Button
                  onClick={handleStartQuiz}
                  className="bg-gradient-to-r from-[#c44c6b] to-[#ad445f] hover:from-[#ad445f] hover:to-[#c44c6b] text-white px-8 py-3 rounded-lg font-semibold"
                >
                  <HelpCircle className="w-5 h-5 ml-2" />
                  بدء الاختبار
                </Button>
              </div>

              {/* Preview Notice */}
              <div className="mt-6 bg-gradient-to-r from-emerald-50 to-blue-50 border border-emerald-200 rounded-lg p-4 dark:from-emerald-950/40 dark:to-blue-950/40 dark:border-emerald-800">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-emerald-800 text-sm dark:text-emerald-200">
                      معاينة مجانية
                    </h4>
                    <p className="text-emerald-700 text-xs dark:text-emerald-300">
                      هذا اختبار معاينة مجاني. سجل في الدورة للوصول إلى جميع
                      الاختبارات
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
