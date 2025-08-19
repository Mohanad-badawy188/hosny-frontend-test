"use client";

import { CheckCircle, Circle, FileText, Clock, Trophy, RotateCcw, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Quiz {
  id: string;
  title: string;
  description: string;
  timeLimit?: number;
  maxAttempts: number;
  passingScore?: number;
  totalQuestions: number;
  totalPoints: number;
  isPublished: boolean;
  attempts: QuizAttempt[];
}

interface QuizAttempt {
  id: string;
  attemptNumber: number;
  score?: number;
  maxScore?: number;
  percentage?: number;
  isPassed?: boolean;
  status: "in_progress" | "completed" | "abandoned" | "timed_out";
  startedAt: string;
  completedAt?: string;
  timeSpent?: number;
}

interface QuizCardProps {
  quiz: Quiz;
  onStartQuiz: (quiz: Quiz) => void;
  isCurrentQuiz?: boolean;
}

export default function QuizCard({ quiz, onStartQuiz, isCurrentQuiz }: QuizCardProps) {
  const getQuizStatus = () => {
    if (quiz.attempts.length === 0) return "not-started";
    const latestAttempt = quiz.attempts[quiz.attempts.length - 1];
    if (latestAttempt.status === "in_progress") return "in-progress";
    if (latestAttempt.isPassed) return "passed";
    return "failed";
  };

  const canTakeQuiz = () => {
    const completedAttempts = quiz.attempts.filter((a) => a.status === "completed").length;
    return quiz.maxAttempts === -1 || completedAttempts < quiz.maxAttempts;
  };

  const getBestScore = () => {
    if (quiz.attempts.length === 0) return 0;
    return Math.max(...quiz.attempts.map((a) => a.percentage || 0));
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
          ) : status === "in-progress" ? (
            <Circle className="w-4 h-4 sm:w-5 sm:w-5 text-[#c44c6b]" />
          ) : (
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          )}
        </div>
        
        <div className="flex-1 text-right">
          <div className="flex items-center justify-between mb-1">
            <h5
              className={`text-xs sm:text-sm font-medium line-clamp-1 ${
                isCurrentQuiz
                  ? "text-[#c44c6b] font-semibold"
                  : "text-gray-700"
              }`}
            >
              {quiz.title}
            </h5>
            
            <div className="flex items-center gap-1">
              {status === "passed" && (
                <Badge className="bg-green-100 text-green-800 text-xs">نجح</Badge>
              )}
              {status === "failed" && (
                <Badge className="bg-red-100 text-red-800 text-xs">فشل</Badge>
              )}
              {status === "in-progress" && (
                <Badge className="bg-[#c44c6b]/20 text-[#c44c6b] text-xs">قيد التقدم</Badge>
              )}
              {status === "not-started" && (
                <Badge variant="outline" className="text-xs border-[#c44c6b]/30 text-[#c44c6b]">
                  جديد
                </Badge>
              )}
            </div>
          </div>
          
          <p className="text-xs text-gray-600 mb-2 line-clamp-2">{quiz.description}</p>
          
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {quiz.totalQuestions} سؤال
              </span>
              <span className="flex items-center gap-1">
                <Trophy className="w-3 h-3" />
                {quiz.totalPoints} نقطة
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
              المحاولة {quiz.attempts.length}/{quiz.maxAttempts === -1 ? "∞" : quiz.maxAttempts}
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
