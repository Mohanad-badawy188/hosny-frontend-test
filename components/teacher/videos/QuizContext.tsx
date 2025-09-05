"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { Quiz, QuizQuestion } from "@/types/course";
import {
  FrontendQuizState,
  FrontendQuizAnswer,
  FrontendQuizAttempt,
  QuizAction,
  QuizResult,
} from "./types";

interface QuizContextType {
  state: FrontendQuizState;
  quiz: Quiz | null;
  startQuiz: () => void;
  resetQuiz: () => void;
  resetAll: () => void;
  setAnswer: (questionId: string, answer: Partial<FrontendQuizAnswer>) => void;
  nextQuestion: () => void;
  previousQuestion: () => void;
  goToQuestion: (index: number) => void;
  submitQuiz: () => void;
  startReview: () => void;
  exitReview: () => void;
  calculateScore: () => QuizResult;
  getCurrentQuestion: () => QuizQuestion | null;
  getTotalQuestions: () => number;
  isAnswered: (questionId: string) => boolean;
  canGoNext: () => boolean;
  canGoPrevious: () => boolean;
}

const QuizContext = createContext<QuizContextType | null>(null);

const initialState: FrontendQuizState = {
  isStarted: false,
  isCompleted: false,
  showResults: false,
  reviewMode: false,
  currentQuestionIndex: 0,
  answers: [],
  userAnswers: [],
  startTime: null,
  endTime: null,
  attempts: [],
};

function quizReducer(
  state: FrontendQuizState,
  action: QuizAction
): FrontendQuizState {
  switch (action.type) {
    case "START_QUIZ":
      return {
        ...state,
        isStarted: true,
        isCompleted: false,
        showResults: false,
        reviewMode: false,
        currentQuestionIndex: 0,
        startTime: new Date(),
        endTime: null,
      };

    case "COMPLETE_QUIZ":
      return {
        ...state,
        isCompleted: true,
        showResults: true,
        endTime: new Date(),
        attempts: [...state.attempts, action.attempt],
      };

    case "RESET_QUIZ":
      // Properly reset everything while keeping attempts
      const quizQuestions = action.quiz?.questions || [];
      return {
        ...initialState,
        attempts: state.attempts, // Keep attempts history
        answers: quizQuestions.map((question) => ({
          questionId: question.id,
          selectedOptions: [],
          answerText: "",
          answerNumber: undefined,
          answerBoolean: undefined,
        })),
        userAnswers: quizQuestions.map((question) => ({
          questionId: question.id,
          selectedOptions: [],
          answerText: "",
          answerNumber: undefined,
          answerBoolean: undefined,
        })),
      };

    case "RESET_ALL":
      // Complete reset including attempts (for lesson changes)
      const allQuizQuestions = action.quiz?.questions || [];
      return {
        ...initialState,
        attempts: [], // Clear all attempts for new lesson
        answers: allQuizQuestions.map((question) => ({
          questionId: question.id,
          selectedOptions: [],
          answerText: "",
          answerNumber: undefined,
          answerBoolean: undefined,
        })),
        userAnswers: allQuizQuestions.map((question) => ({
          questionId: question.id,
          selectedOptions: [],
          answerText: "",
          answerNumber: undefined,
          answerBoolean: undefined,
        })),
      };

    case "SET_ANSWER":
      const updatedAnswers = state.answers.map((answer) =>
        answer.questionId === action.questionId
          ? { ...answer, ...action.answer }
          : answer
      );

      // Also update userAnswers if not in review mode
      const updatedUserAnswers = state.reviewMode
        ? state.userAnswers
        : state.userAnswers.map((answer) =>
            answer.questionId === action.questionId
              ? { ...answer, ...action.answer }
              : answer
          );

      return {
        ...state,
        answers: updatedAnswers,
        userAnswers: updatedUserAnswers,
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.min(
          state.currentQuestionIndex + 1,
          state.answers.length - 1
        ),
      };

    case "PREVIOUS_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
      };

    case "GO_TO_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.max(
          0,
          Math.min(action.index, state.answers.length - 1)
        ),
      };

    case "START_REVIEW":
      return {
        ...state,
        reviewMode: true,
        showResults: false,
        currentQuestionIndex: 0,
        answers: action.answers,
      };

    case "EXIT_REVIEW":
      return {
        ...state,
        reviewMode: false,
        showResults: true,
        currentQuestionIndex: 0,
      };

    case "SHOW_RESULTS":
      return {
        ...state,
        showResults: true,
      };

    case "HIDE_RESULTS":
      return {
        ...state,
        showResults: false,
      };

    default:
      return state;
  }
}

interface QuizProviderProps {
  children: React.ReactNode;
  quiz: Quiz | null;
}

export function QuizProvider({ children, quiz }: QuizProviderProps) {
  const [state, dispatch] = useReducer(quizReducer, {
    ...initialState,
    answers:
      quiz?.questions?.map((question) => ({
        questionId: question.id,
        selectedOptions: [],
        answerText: "",
        answerNumber: undefined,
        answerBoolean: undefined,
      })) || [],
    userAnswers:
      quiz?.questions?.map((question) => ({
        questionId: question.id,
        selectedOptions: [],
        answerText: "",
        answerNumber: undefined,
        answerBoolean: undefined,
      })) || [],
  });

  // Track lesson changes to reset quiz state
  const prevQuizIdRef = useRef<string | null>(null);

  useEffect(() => {
    const currentQuizId = quiz?.id || null;
    if (
      prevQuizIdRef.current !== null &&
      prevQuizIdRef.current !== currentQuizId
    ) {
      // Quiz/lesson changed, reset everything
      dispatch({ type: "RESET_ALL", quiz });
    }
    prevQuizIdRef.current = currentQuizId;
  }, [quiz?.id, quiz]);

  const startQuiz = useCallback(() => {
    dispatch({ type: "START_QUIZ" });
  }, []);

  const resetQuiz = useCallback(() => {
    dispatch({ type: "RESET_QUIZ", quiz });
  }, [quiz]);

  const resetAll = useCallback(() => {
    dispatch({ type: "RESET_ALL", quiz });
  }, [quiz]);

  const setAnswer = useCallback(
    (questionId: string, answer: Partial<FrontendQuizAnswer>) => {
      dispatch({ type: "SET_ANSWER", questionId, answer });
    },
    []
  );

  const nextQuestion = useCallback(() => {
    dispatch({ type: "NEXT_QUESTION" });
  }, []);

  const previousQuestion = useCallback(() => {
    dispatch({ type: "PREVIOUS_QUESTION" });
  }, []);

  const goToQuestion = useCallback((index: number) => {
    dispatch({ type: "GO_TO_QUESTION", index });
  }, []);

  const calculateScore = useCallback((): QuizResult => {
    if (!quiz?.questions) {
      return {
        score: 0,
        total: 0,
        percentage: 0,
        passed: false,
        correctAnswers: 0,
        totalQuestions: 0,
      };
    }

    let totalPoints = 0;
    let earnedPoints = 0;
    let correctAnswers = 0;

    quiz.questions.forEach((question) => {
      totalPoints += question.points || 1;
      const answer = state.userAnswers.find(
        (a) => a.questionId === question.id
      );
      let isCorrect = false;

      if (answer) {
        switch (question.type) {
          case "MULTIPLE_CHOICE":
            const correctOption = question.options.find((opt) => opt.isCorrect);
            if (
              correctOption &&
              answer.selectedOptions?.includes(correctOption.id)
            ) {
              earnedPoints += question.points || 1;
              isCorrect = true;
            }
            break;

          case "MULTIPLE_SELECT":
            const correctOptions = question.options.filter(
              (opt) => opt.isCorrect
            );
            const selectedCorrectOptions = correctOptions.filter((opt) =>
              answer.selectedOptions?.includes(opt.id)
            );
            if (
              selectedCorrectOptions.length === correctOptions.length &&
              answer.selectedOptions?.length === correctOptions.length
            ) {
              earnedPoints += question.points || 1;
              isCorrect = true;
            }
            break;

          case "TRUE_FALSE":
            const trueFalseCorrect = question.options.find(
              (opt) => opt.isCorrect
            );
            if (trueFalseCorrect) {
              const isTrueOption =
                trueFalseCorrect.optionText === "صح" ||
                trueFalseCorrect.optionText === "True" ||
                trueFalseCorrect.optionText === "true";
              const expectedAnswer = isTrueOption;
              if (answer.answerBoolean === expectedAnswer) {
                earnedPoints += question.points || 1;
                isCorrect = true;
              }
            }
            break;

          case "FILL_IN_THE_BLANK":
            const fillCorrectOptions = question.options.filter(
              (opt) => opt.isCorrect
            );
            const userAnswer = answer.answerText?.trim();
            isCorrect = fillCorrectOptions.some((opt) => {
              const correctAnswer = opt.optionText?.trim();
              if (question.caseSensitive) {
                return userAnswer === correctAnswer;
              }
              return userAnswer?.toLowerCase() === correctAnswer?.toLowerCase();
            });
            if (isCorrect) {
              earnedPoints += question.points || 1;
            }
            break;

          case "NUMERIC":
            const numericCorrectOptions = question.options.filter(
              (opt) => opt.isCorrect
            );
            const userNumber = answer.answerNumber;
            isCorrect = numericCorrectOptions.some((opt) => {
              const correctNumber = parseFloat(opt.optionText || "0");
              return Math.abs((userNumber || 0) - correctNumber) < 0.001;
            });
            if (isCorrect) {
              earnedPoints += question.points || 1;
            }
            break;
        }
      }

      if (isCorrect) {
        correctAnswers++;
      }
    });

    const percentage =
      totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    const passed = quiz.passingScore ? percentage >= quiz.passingScore : true;

    return {
      score: earnedPoints,
      total: totalPoints,
      percentage,
      passed,
      correctAnswers,
      totalQuestions: quiz.questions.length,
    };
  }, [quiz, state.userAnswers]);

  const submitQuiz = useCallback(() => {
    const result = calculateScore();
    const attempt: FrontendQuizAttempt = {
      id: `attempt_${Date.now()}`,
      attemptNumber: state.attempts.length + 1,
      startedAt: state.startTime || new Date(),
      completedAt: new Date(),
      score: result.percentage,
      totalPoints: result.score,
      maxPoints: result.total,
      passed: result.passed,
      answers: [...state.userAnswers],
    };

    dispatch({ type: "COMPLETE_QUIZ", result, attempt });
  }, [
    calculateScore,
    state.attempts.length,
    state.startTime,
    state.userAnswers,
  ]);

  const startReview = useCallback(() => {
    if (!quiz?.questions) return;

    // Generate correct answers for review
    const correctAnswers: FrontendQuizAnswer[] = quiz.questions.map(
      (question) => {
        const correctOptions = question.options.filter((opt) => opt.isCorrect);

        switch (question.type) {
          case "MULTIPLE_CHOICE":
          case "MULTIPLE_SELECT":
            return {
              questionId: question.id,
              selectedOptions: correctOptions.map((opt) => opt.id),
            };

          case "TRUE_FALSE":
            const correctOption = correctOptions[0];
            const isTrueOption =
              correctOption?.optionText === "صح" ||
              correctOption?.optionText === "True" ||
              correctOption?.optionText === "true";
            return {
              questionId: question.id,
              answerBoolean: isTrueOption,
            };

          case "FILL_IN_THE_BLANK":
            return {
              questionId: question.id,
              answerText: correctOptions[0]?.optionText || "",
            };

          case "NUMERIC":
            return {
              questionId: question.id,
              answerNumber: parseFloat(correctOptions[0]?.optionText || "0"),
            };

          default:
            return {
              questionId: question.id,
              answerText: correctOptions[0]?.optionText || "",
            };
        }
      }
    );

    dispatch({ type: "START_REVIEW", answers: correctAnswers });
  }, [quiz]);

  const exitReview = useCallback(() => {
    dispatch({ type: "EXIT_REVIEW" });
  }, []);

  const getCurrentQuestion = useCallback(() => {
    if (
      !quiz?.questions ||
      state.currentQuestionIndex >= quiz.questions.length
    ) {
      return null;
    }
    return quiz.questions[state.currentQuestionIndex];
  }, [quiz, state.currentQuestionIndex]);

  const getTotalQuestions = useCallback(() => {
    return quiz?.questions?.length || 0;
  }, [quiz]);

  const isAnswered = useCallback(
    (questionId: string) => {
      const answer = state.userAnswers.find((a) => a.questionId === questionId);
      if (!answer) return false;

      return !!(
        answer.selectedOptions?.length ||
        answer.answerText ||
        answer.answerNumber !== undefined ||
        answer.answerBoolean !== undefined
      );
    },
    [state.userAnswers]
  );

  const canGoNext = useCallback(() => {
    return state.currentQuestionIndex < getTotalQuestions() - 1;
  }, [state.currentQuestionIndex, getTotalQuestions]);

  const canGoPrevious = useCallback(() => {
    return state.currentQuestionIndex > 0;
  }, [state.currentQuestionIndex]);

  const value: QuizContextType = {
    state,
    quiz,
    startQuiz,
    resetQuiz,
    resetAll,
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
  };

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) {
    throw new Error("useQuiz must be used within a QuizProvider");
  }
  return context;
}
