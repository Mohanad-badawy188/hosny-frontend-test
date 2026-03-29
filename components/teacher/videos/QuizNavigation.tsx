"use client";

import { ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FrontendQuizAnswer } from "./types";

interface QuizNavigationProps {
  currentQuestionIndex: number;
  totalQuestions: number;
  answers: FrontendQuizAnswer[];
  reviewMode: boolean;
  onPreviousQuestion: () => void;
  onNextQuestion: () => void;
  onGoToQuestion: (index: number) => void;
  onSubmitQuiz: () => void;
  onExitReview: () => void;
  canGoNext: () => boolean;
  canGoPrevious: () => boolean;
}

export default function QuizNavigation({
  currentQuestionIndex,
  totalQuestions,
  answers,
  reviewMode,
  onPreviousQuestion,
  onNextQuestion,
  onGoToQuestion,
  onSubmitQuiz,
  onExitReview,
  canGoNext,
  canGoPrevious,
}: QuizNavigationProps) {
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  return (
    <div className="border-t border-gray-200 p-4 dark:border-border">
      <div className="flex items-center justify-between">
        <Button
          onClick={onPreviousQuestion}
          disabled={!canGoPrevious()}
          variant="outline"
          className="flex items-center gap-2 dark:border-zinc-600 dark:bg-card dark:text-zinc-100 dark:hover:bg-zinc-800"
        >
          <ChevronRight className="w-4 h-4" />
          السابق
        </Button>

        <div className="flex gap-2">
          {Array.from({ length: totalQuestions }, (_, index) => {
            const hasAnswer =
              (answers[index]?.selectedOptions?.length || 0) > 0 ||
              (answers[index]?.answerText &&
                answers[index]?.answerText.trim().length > 0) ||
              answers[index]?.answerBoolean !== undefined ||
              (answers[index]?.answerNumber !== undefined &&
                answers[index]?.answerNumber !== null);

            let buttonClass = "w-8 h-8 rounded-full text-sm font-medium";

            if (index === currentQuestionIndex) {
              buttonClass += reviewMode
                ? " bg-blue-600 text-white"
                : " bg-yellow-600 text-white";
            } else if (reviewMode) {
              // In review mode, show different colors based on whether there's an answer
              buttonClass += hasAnswer
                ? " bg-blue-100 text-blue-600"
                : " bg-gray-100 text-gray-600";
            } else {
              // In normal mode, show green if answered
              buttonClass += hasAnswer
                ? " bg-green-100 text-green-600"
                : " bg-gray-100 text-gray-600";
            }

            return (
              <button
                key={index}
                onClick={() => onGoToQuestion(index)}
                className={buttonClass}
                title={
                  reviewMode
                    ? `مراجعة السؤال ${index + 1}`
                    : `السؤال ${index + 1}`
                }
              >
                {index + 1}
              </button>
            );
          })}
        </div>

        {reviewMode ? (
          <Button
            onClick={onExitReview}
            className="text-white flex items-center gap-2"
            style={{ backgroundColor: '#873b6f' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#7a3563';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#873b6f';
            }}
          >
            العودة للنتائج
          </Button>
        ) : isLastQuestion ? (
          <Button
            onClick={onSubmitQuiz}
            className="text-white flex items-center gap-2"
            style={{ backgroundColor: '#873b6f' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#7a3563';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#873b6f';
            }}
          >
            إنهاء الاختبار
          </Button>
        ) : (
          <Button
            onClick={onNextQuestion}
            disabled={!canGoNext()}
            className="flex items-center gap-2 text-white"
            style={{ backgroundColor: '#873b6f' }}
            onMouseEnter={(e) => {
              if (!e.currentTarget.disabled) {
                e.currentTarget.style.backgroundColor = '#7a3563';
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#873b6f';
            }}
          >
            التالي
            <ChevronLeft className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
