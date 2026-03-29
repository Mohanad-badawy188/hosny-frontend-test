"use client";

import { Clock, CheckCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface QuizHeaderProps {
  lessonTitle: string;
  currentQuestionIndex: number;
  totalQuestions: number;
  reviewMode: boolean;
  progress: number;
}

export default function QuizHeader({
  lessonTitle,
  currentQuestionIndex,
  totalQuestions,
  reviewMode,
  progress,
}: QuizHeaderProps) {
  return (
    <div className="border-b border-gray-200 p-4 dark:border-border">
      {reviewMode && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg dark:border-blue-800/50 dark:bg-blue-950/30">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-sm font-medium text-blue-800 dark:text-blue-200">
              وضع المراجعة - مراجعة الإجابات الصحيحة
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-2 text-xs">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-100 border border-green-200 rounded"></div>
              <span className="text-green-700">الإجابات الصحيحة</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-100 border border-red-200 rounded"></div>
              <span className="text-red-700">إجاباتك الخاطئة</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-blue-100 border border-blue-200 rounded"></div>
              <span className="text-blue-700">إجاباتك</span>
            </div>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-zinc-100">{lessonTitle}</h3>
        </div>
        <div className="text-sm text-gray-600 dark:text-zinc-400">
          {currentQuestionIndex + 1} من {totalQuestions}
        </div>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  );
}
