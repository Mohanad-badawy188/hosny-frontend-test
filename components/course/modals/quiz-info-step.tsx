"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { Quiz } from "./QuizModal";
import type { QuizFormData } from "./AddQuizModal";

interface QuizInfoStepProps {
  quiz?: Quiz;
  setQuiz?: (quiz: Quiz) => void;
  quizData?: QuizFormData;
  setQuizData?: (quizData: QuizFormData) => void;
  isLessonLevel?: boolean;
}

export function QuizInfoStep({
  quiz,
  setQuiz,
  quizData,
  setQuizData,
  isLessonLevel = false,
}: QuizInfoStepProps) {
  // Support both old and new formats
  if (isLessonLevel && quizData && setQuizData) {
    return (
      <div className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            معلومات الدرس
          </h3>
          <p className="text-blue-700 text-sm">
            سيتم إنشاء درس من نوع اختبار. يمكن للطلاب الوصول إلى هذا الاختبار
            كجزء من محتوى الكورس.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="lesson-title">عنوان الدرس</Label>
            <Input
              id="lesson-title"
              placeholder="أدخل عنوان الدرس"
              value={quizData.title}
              onChange={(e) =>
                setQuizData({ ...quizData, title: e.target.value })
              }
              dir="rtl"
              className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="lesson-duration">مدة الدرس (دقيقة)</Label>
            <Input
              id="lesson-duration"
              type="number"
              min="1"
              placeholder="30"
              value={quizData.duration}
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  duration: parseInt(e.target.value) || 30,
                })
              }
              className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="lesson-description">وصف الدرس</Label>
          <Textarea
            id="lesson-description"
            placeholder="أدخل وصف الدرس"
            value={quizData.description}
            onChange={(e) =>
              setQuizData({ ...quizData, description: e.target.value })
            }
            rows={3}
            dir="rtl"
            className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
          />
        </div>

        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="lesson-preview"
            checked={quizData.isPreview}
            onCheckedChange={(checked) =>
              setQuizData({ ...quizData, isPreview: checked })
            }
          />
          <Label htmlFor="lesson-preview" className="text-sm font-medium">
            درس مجاني (معاينة)
          </Label>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            معلومات الاختبار
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="quiz-title">عنوان الاختبار</Label>
              <Input
                id="quiz-title"
                placeholder="أدخل عنوان الاختبار"
                value={quizData.quiz.title}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    quiz: { ...quizData.quiz, title: e.target.value },
                  })
                }
                dir="rtl"
                className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quiz-time-limit">الحد الزمني (دقيقة)</Label>
              <Input
                id="quiz-time-limit"
                type="number"
                min="1"
                placeholder="30"
                value={quizData.quiz.timeLimit || ""}
                onChange={(e) =>
                  setQuizData({
                    ...quizData,
                    quiz: {
                      ...quizData.quiz,
                      timeLimit: parseInt(e.target.value) || undefined,
                    },
                  })
                }
                className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
              />
            </div>
          </div>

          <div className="space-y-2 mt-4">
            <Label htmlFor="quiz-description">وصف الاختبار</Label>
            <Textarea
              id="quiz-description"
              placeholder="أدخل وصف الاختبار"
              value={quizData.quiz.description}
              onChange={(e) =>
                setQuizData({
                  ...quizData,
                  quiz: { ...quizData.quiz, description: e.target.value },
                })
              }
              rows={3}
              dir="rtl"
              className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
            />
          </div>
        </div>
      </div>
    );
  }

  // Original format for backward compatibility
  if (quiz && setQuiz) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="quiz-title">عنوان الاختبار</Label>
          <Input
            id="quiz-title"
            placeholder="أدخل عنوان الاختبار"
            value={quiz.title}
            onChange={(e) => setQuiz({ ...quiz, title: e.target.value })}
            dir="rtl"
            className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="quiz-description">وصف الاختبار (اختياري)</Label>
          <Textarea
            id="quiz-description"
            placeholder="أدخل وصف الاختبار"
            value={quiz.description}
            onChange={(e) => setQuiz({ ...quiz, description: e.target.value })}
            rows={4}
            dir="rtl"
            className="border-2 border-gray-200 focus:border-[#c44c6b] rounded-lg"
          />
        </div>
      </div>
    );
  }

  return null;
}
