"use client";

import { CheckCircle, XCircle } from "lucide-react";
import { Lesson, Quiz } from "@/types/course";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FrontendQuizAttempt } from "./types";

interface QuizResultsScreenProps {
  lesson: Lesson;
  quiz: Quiz;
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  onRetakeQuiz: () => void;
  onReviewQuiz: () => void;
  attempts: FrontendQuizAttempt[];
}

export default function QuizResultsScreen({
  lesson,
  quiz,
  score,
  total,
  percentage,
  passed,
  onRetakeQuiz,
  onReviewQuiz,
  attempts,
}: QuizResultsScreenProps) {
  return (
    <div
      className="w-full bg-white rounded-lg border border-gray-200 p-6 dark:border-border dark:bg-card"
      dir="rtl"
    >
      <div className="flex flex-col items-center justify-center text-center space-y-6">
        {/* Result Icon */}
        <div
          className={`w-16 h-16 rounded-full flex items-center justify-center ${
            passed
              ? "bg-green-100 text-green-600 dark:bg-green-900/40 dark:text-green-400"
              : "bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400"
          }`}
        >
          {passed ? (
            <CheckCircle className="w-8 h-8" />
          ) : (
            <XCircle className="w-8 h-8" />
          )}
        </div>

        {/* Result Title */}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
            {passed ? "تهانينا! لقد نجحت في الاختبار" : "لم تنجح في الاختبار"}
          </h3>
          <p className="text-gray-600 dark:text-zinc-400">نتيجة الاختبار</p>
        </div>

        {/* Score Display */}
        <div className="grid grid-cols-3 gap-4 w-full max-w-md">
          <div className="bg-gray-50 rounded-lg p-4 dark:bg-muted">
            <div className="text-2xl font-bold text-gray-900 dark:text-zinc-100">{score}</div>
            <div className="text-sm text-gray-600 dark:text-zinc-400">النقاط المكتسبة</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 dark:bg-muted">
            <div className="text-2xl font-bold text-gray-900 dark:text-zinc-100">{total}</div>
            <div className="text-sm text-gray-600 dark:text-zinc-400">إجمالي النقاط</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-4 dark:bg-muted">
            <div className="text-2xl font-bold text-gray-900 dark:text-zinc-100">
              {percentage}%
            </div>
            <div className="text-sm text-gray-600 dark:text-zinc-400">النسبة المئوية</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full max-w-md">
          <Progress value={percentage} className="h-3" />
          <p className="text-sm text-gray-600 mt-2 dark:text-zinc-400">
            {quiz.passingScore && `درجة النجاح: ${quiz.passingScore}%`}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 w-full max-w-md">
          <div className="flex gap-3">
            <Button 
              onClick={onRetakeQuiz} 
              className="flex-1 text-white"
              style={{ backgroundColor: '#873b6f' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#7a3563';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
            >
              إعادة المحاولة
            </Button>
            <Button
              onClick={onReviewQuiz}
              className="flex-1 text-white"
              style={{ backgroundColor: '#873b6f' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#7a3563';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#873b6f';
              }}
            >
              مراجعة الإجابات الصحيحة
            </Button>
          </div>

          {attempts.length > 0 && (
            <div className="w-full bg-blue-50 border border-blue-200 rounded-lg p-4 dark:border-blue-800/50 dark:bg-blue-950/30">
              <h4 className="text-sm font-medium text-blue-900 mb-2 dark:text-blue-200">
                سجل المحاولات ({attempts.length})
              </h4>
              <div className="space-y-1">
                {attempts.slice(-3).map((attempt, index) => (
                  <div
                    key={attempt.id}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-blue-800 dark:text-blue-200">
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
                      <span className="text-blue-700 font-medium dark:text-blue-300">
                        {attempt.score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
