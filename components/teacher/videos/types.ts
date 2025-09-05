// Frontend-only quiz types and interfaces
import { Quiz } from "@/types/course";

export interface FrontendQuizAnswer {
  questionId: string;
  selectedOptions?: string[];
  answerText?: string;
  answerNumber?: number;
  answerBoolean?: boolean;
}

export interface FrontendQuizState {
  isStarted: boolean;
  isCompleted: boolean;
  showResults: boolean;
  reviewMode: boolean;
  currentQuestionIndex: number;
  answers: FrontendQuizAnswer[];
  userAnswers: FrontendQuizAnswer[]; // Store user's answers for comparison in review
  startTime: Date | null;
  endTime: Date | null;
  attempts: FrontendQuizAttempt[];
}

export interface FrontendQuizAttempt {
  id: string;
  attemptNumber: number;
  startedAt: Date;
  completedAt: Date | null;
  score: number; // percentage
  totalPoints: number;
  maxPoints: number;
  passed: boolean;
  answers: FrontendQuizAnswer[];
}

export interface QuizResult {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  correctAnswers: number;
  totalQuestions: number;
}

export type QuizAction =
  | { type: "START_QUIZ" }
  | { type: "COMPLETE_QUIZ"; result: QuizResult; attempt: FrontendQuizAttempt }
  | { type: "RESET_QUIZ"; quiz?: Quiz | null }
  | { type: "RESET_ALL"; quiz?: Quiz | null }
  | {
      type: "SET_ANSWER";
      questionId: string;
      answer: Partial<FrontendQuizAnswer>;
    }
  | { type: "NEXT_QUESTION" }
  | { type: "PREVIOUS_QUESTION" }
  | { type: "GO_TO_QUESTION"; index: number }
  | { type: "START_REVIEW"; answers: FrontendQuizAnswer[] }
  | { type: "EXIT_REVIEW" }
  | { type: "SHOW_RESULTS" }
  | { type: "HIDE_RESULTS" };
