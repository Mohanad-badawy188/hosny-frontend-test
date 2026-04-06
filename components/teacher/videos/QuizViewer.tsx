"use client";

import { Target } from "lucide-react";
import { Lesson } from "@/types/course";
import { QuizProvider, useQuiz } from "./QuizContext";
import QuizStartScreen from "./QuizStartScreen";
import QuizResultsScreen from "./QuizResultsScreen";
import QuizHeader from "./QuizHeader";
import QuestionRenderer from "./QuestionRenderer";
import QuizNavigation from "./QuizNavigation";

interface QuizViewerProps {
  lesson: Lesson;
}

// Internal component that uses the quiz context
function QuizViewerContent({ lesson }: QuizViewerProps) {
  const {
    state,
    quiz,
    startQuiz,
    resetQuiz,
    setAnswer,
    nextQuestion,
    previousQuestion,
    goToQuestion,
    submitQuiz,
    startReview,
    exitReview,
    calculateScore,
    getCurrentQuestion,
    getTotalQuestions,
    isAnswered,
    canGoNext,
    canGoPrevious,
  } = useQuiz();

  const currentQuestion = getCurrentQuestion();
  const totalQuestions = getTotalQuestions();
  const progress =
    totalQuestions > 0
      ? ((state.currentQuestionIndex + 1) / totalQuestions) * 100
      : 0;

  if (!quiz) {
    return (
      <div
        className="w-full bg-white rounded-lg border border-gray-200 p-6 dark:border-border dark:bg-card"
        dir="rtl"
      >
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 dark:bg-yellow-900/40 dark:text-yellow-400">
            <Target className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-zinc-100">
              {lesson.title}
            </h3>
            <p className="text-sm text-gray-600 font-medium dark:text-zinc-400" style={{fontFamily: 'Makdessi, Arial, Helvetica, sans-serif', fontWeight: 500, lineHeight: '1.6', wordBreak: 'keep-all', overflowWrap: 'break-word', WebkitFontSmoothing: 'antialiased', textRendering: 'optimizeLegibility', unicodeBidi: 'embed', fontFeatureSettings: '"liga" 1, "kern" 1, "calt" 1'}}>لا توجد بيانات اختبار متاحة</p>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Start Screen (show when not started)
  if (!state.isStarted) {
    return (
      <QuizStartScreen
        lesson={lesson}
        quiz={quiz}
        onStartQuiz={startQuiz}
        attempts={state.attempts}
      />
    );
  }

  // Quiz Results Screen
  if (state.isCompleted && state.showResults) {
    const result = calculateScore();

    return (
      <QuizResultsScreen
        lesson={lesson}
        quiz={quiz}
        score={result.score}
        total={result.total}
        percentage={result.percentage}
        passed={result.passed}
        onRetakeQuiz={resetQuiz}
        onReviewQuiz={startReview}
        attempts={state.attempts}
      />
    );
  }

  // Active Quiz Screen
  return (
    <div
      className="w-full bg-white rounded-lg border border-gray-200 dark:border-border dark:bg-card"
      dir="rtl"
    >
      <QuizHeader
        lessonTitle={lesson.title}
        currentQuestionIndex={state.currentQuestionIndex}
        totalQuestions={totalQuestions}
        reviewMode={state.reviewMode}
        progress={progress}
      />

      <div className="p-6 min-h-[600px]">
        {currentQuestion && (
          <QuestionRenderer
            question={currentQuestion}
            currentAnswer={state.answers.find(
              (a) => a.questionId === currentQuestion.id
            )}
            userAnswer={state.userAnswers.find(
              (a) => a.questionId === currentQuestion.id
            )}
            reviewMode={state.reviewMode}
            showResults={state.showResults}
            onAnswerChange={setAnswer}
          />
        )}
      </div>

      <QuizNavigation
        currentQuestionIndex={state.currentQuestionIndex}
        totalQuestions={totalQuestions}
        answers={state.answers}
        reviewMode={state.reviewMode}
        onPreviousQuestion={previousQuestion}
        onNextQuestion={nextQuestion}
        onGoToQuestion={goToQuestion}
        onSubmitQuiz={submitQuiz}
        onExitReview={exitReview}
        canGoNext={canGoNext}
        canGoPrevious={canGoPrevious}
      />
    </div>
  );
}

// Main component with provider wrapper
export default function QuizViewer({ lesson }: QuizViewerProps) {
  return (
    <QuizProvider quiz={lesson.quiz || null}>
      <QuizViewerContent lesson={lesson} />
    </QuizProvider>
  );
}
