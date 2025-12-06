"use client";

import { Play, Target, RotateCcw } from "lucide-react";
import { Lesson, Quiz } from "@/types/course";
import { Button } from "@/components/ui/button";

import { FrontendQuizAttempt } from "./types";

interface QuizStartScreenProps {
  lesson: Lesson;
  quiz: Quiz;
  onStartQuiz: () => void;
  attempts: FrontendQuizAttempt[];
}

export default function QuizStartScreen({
  lesson,
  quiz,
  onStartQuiz,
  attempts,
}: QuizStartScreenProps) {
  const formatTimeLimit = (timeLimit?: number) => {
    if (!timeLimit) return "بدون حد زمني";

    if (timeLimit < 60) {
      return `${timeLimit} دقيقة`;
    } else {
      const hours = Math.floor(timeLimit / 60);
      const minutes = timeLimit % 60;
      return minutes > 0 ? `${hours} ساعة و ${minutes} دقيقة` : `${hours} ساعة`;
    }
  };

  return (
    <div
      className="w-full bg-white rounded-lg border border-gray-200 p-6"
      dir="rtl"
    >
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        {/* Quiz Icon */}
        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
          <Target className="w-8 h-8" />
        </div>

        {/* Quiz Info */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-gray-900">
            {lesson.title}
          </h3>
          <p className="text-sm text-gray-600 max-w-md">{lesson.description}</p>
        </div>

        {/* Quiz Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 w-full max-w-md">
          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-lg font-semibold text-gray-900">
              {quiz.questions?.length || 0}
            </div>
            <div className="text-xs text-gray-600">أسئلة</div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3">
            <div className="text-lg font-semibold text-gray-900">
              {quiz.passingScore ? `${quiz.passingScore}%` : "N/A"}
            </div>
            <div className="text-xs text-gray-600">النجاح</div>
          </div>
        </div>

        {/* Previous Attempts Info */}
        {attempts && attempts.length > 0 && (
          <div className="w-full max-w-md bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-blue-900">
                المحاولات السابقة
              </h4>
              <span className="text-sm text-blue-700">
                {attempts.length} محاولة
              </span>
            </div>
            <div className="space-y-1">
              {attempts.slice(-3).map((attempt, index) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="text-blue-800">
                    محاولة {attempt.attemptNumber}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        attempt.passed
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {attempt.passed ? "نجح" : "لم ينجح"}
                    </span>
                    <span className="text-blue-700 font-medium">
                      {attempt.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quiz Settings */}
        <div className="w-full max-w-md space-y-2 text-sm text-gray-600">
          {quiz.shuffleQuestions && (
            <div className="flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>ترتيب الأسئلة عشوائي</span>
            </div>
          )}

          {quiz.shuffleAnswers && (
            <div className="flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>ترتيب الإجابات عشوائي</span>
            </div>
          )}

          {quiz.allowRetakes && (
            <div className="flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" />
              <span>يسمح بإعادة المحاولة</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-3">
          <Button
            onClick={onStartQuiz}
            className="w-full text-white"
            size="lg"
            style={{ backgroundColor: '#873b6f' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#7a3563';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#873b6f';
            }}
          >
            <Play className="w-5 h-5 ml-2" />
            بدء الاختبار
          </Button>
        </div>

        {/* Notes */}
        {lesson.notes && (
          <div className="w-full max-w-md mt-4 p-3 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-medium text-gray-900 mb-2">ملاحظات:</h4>
            <p className="text-sm text-gray-600">{lesson.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
}
