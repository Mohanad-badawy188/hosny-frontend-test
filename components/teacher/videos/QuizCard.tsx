"use client";

import {
  CheckCircle,
  Circle,
  FileText,
  Clock,
  Trophy,
  RotateCcw,
  Play,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Quiz } from "@/types/course";

interface QuizCardProps {
  quiz: Quiz;
  onStartQuiz: (quiz: Quiz) => void;
  isCurrentQuiz?: boolean;
}

export default function QuizCard({
  quiz,
  onStartQuiz,
  isCurrentQuiz,
}: QuizCardProps) {
  const getQuizStatus = () => {
    if (quiz.attempts.length === 0) return "not-started";
    const latestAttempt = quiz.attempts[quiz.attempts.length - 1];
    if (latestAttempt.passed) return "passed";
    return "failed";
  };

  const canTakeQuiz = () => {
    const completedAttempts = quiz.attempts.filter((a) => a.isCompleted).length;
    return (
      quiz.maxAttempts === -1 || completedAttempts < (quiz?.maxAttempts || 1)
    );
  };

  const getBestScore = () => {
    if (quiz.attempts.length === 0) return 0;
    return Math.max(...quiz.attempts.map((a) => a.score || 0));
  };

  const status = getQuizStatus();
  const bestScore = getBestScore();

  return (
    <div
      className={`w-full p-3 sm:p-4 text-right transition-colors border-b border-gray-100 last:border-b-0 ${
        isCurrentQuiz
          ? "bg-[#c44c6b]/10 border-r-4 border-r-[#c44c6b]"
          : "hover:bg-[#c44c6b]/5"
      }`}
    >
      <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
        <div className="flex-shrink-0 me-3">
          {status === "passed" ? (
            <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
          ) : status === "failed" ? (
            <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
          ) : (
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          )}
        </div>

        <div className="flex-1 text-right">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1">
              {status === "passed" && (
                <Badge className="bg-green-100 text-green-800 text-xs">
                  نجح
                </Badge>
              )}
              {status === "failed" && (
                <Badge className="bg-red-100 text-red-800 text-xs">فشل</Badge>
              )}

              {status === "not-started" && (
                <Badge
                  variant="outline"
                  className="text-xs border-[#c44c6b]/30 text-[#c44c6b]"
                >
                  جديد
                </Badge>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {quiz.questions.length} سؤال
              </span>

              {quiz.timeLimit && (
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {quiz.timeLimit} دقيقة
                </span>
              )}
            </div>

            {quiz.attempts.length > 0 && (
              <div className="text-left">
                <span className="font-medium text-[#c44c6b]">{bestScore}%</span>
              </div>
            )}
          </div>

          {quiz.attempts.length > 0 && (
            <div className="mt-2 text-xs text-gray-500">
              المحاولة {quiz.attempts.length}/
              {quiz.maxAttempts === -1 ? "∞" : quiz.maxAttempts}
            </div>
          )}
        </div>
      </div>

      {canTakeQuiz() && (
        <div className="mt-3 flex justify-end">
          <Button
            onClick={() => onStartQuiz(quiz)}
            size="sm"
            className={`text-xs px-3 py-1 h-auto ${
              status === "not-started"
                ? "bg-[#c44c6b] hover:bg-[#c44c6b]/90 text-white"
                : "bg-[#c44c6b]/10 text-[#c44c6b] hover:bg-[#c44c6b]/20 border border-[#c44c6b]/30"
            }`}
          >
            {status === "not-started" ? (
              <>
                <Play className="w-3 h-3 ml-1" />
                ابدأ الاختبار
              </>
            ) : (
              <>
                <RotateCcw className="w-3 h-3 ml-1" />
                إعادة الاختبار
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
