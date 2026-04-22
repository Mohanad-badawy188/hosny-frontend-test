"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { Module, Lesson } from "@/types/course";
import LessonItem from "./LessonItem";
import QuizCard from "./QuizCard";
import { useTheme } from "next-themes";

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

interface ModuleCardProps {
  module: Module & { quizzes?: Quiz[] };
  moduleIndex: number;
  currentLesson: Lesson | null;
  currentQuiz?: Quiz | null;
  onToggleModule: (moduleId: string) => void;
  onSelectLesson: (lesson: Lesson) => void;
  onStartQuiz: (quiz: Quiz) => void;
}

export default function ModuleCard({
  module,
  moduleIndex,
  currentLesson,
  currentQuiz,
  onToggleModule,
  onSelectLesson,
  onStartQuiz,
}: ModuleCardProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  // Check if this module contains the current lesson
  const isSelectedModule = currentLesson 
    ? module.lessons.some((lesson) => lesson.id === currentLesson.id)
    : false;

  const moduleBgColor = isDark
    ? isSelectedModule
      ? "#27272a"
      : "#18181b"
    : isSelectedModule
    ? "#e5e7eb"
    : "white";
  const moduleHoverBgColor = isDark
    ? isSelectedModule
      ? "#3f3f46"
      : "#27272a"
    : isSelectedModule
    ? "#d1d5db"
    : "#f5f5f5";
  const numberBgColor = isDark
    ? isSelectedModule
      ? "#3f3f46"
      : "#27272a"
    : isSelectedModule
    ? "#f3f4f6"
    : "#f0f0f0";

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden dark:border-border">
      {/* Module Header */}
      <div className="border-b" style={{ backgroundColor: moduleBgColor }}>
        <button
          onClick={() => onToggleModule(module.id)}
          className="w-full py-2 px-3 sm:py-2.5 sm:px-3 text-right transition-colors"
          style={{ backgroundColor: moduleBgColor }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = moduleHoverBgColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = moduleBgColor;
          }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
              <div className="w-6 h-6 me-3 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-xs sm:text-sm font-bold text-black shadow-sm dark:text-zinc-100 dark:bg-zinc-700" style={{ backgroundColor: numberBgColor, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1" }}>
                <span style={{ display: "block", textAlign: "center" }}>{module.order}</span>
              </div>
              <div className="text-right">
                <h4 className="font-bold text-gray-800 text-xs sm:text-sm line-clamp-1 dark:text-zinc-100">
                  {module.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1 dark:text-zinc-400">
                  {module.lessons.length} درس
                  {module.quizzes && module.quizzes.length > 0 && (
                    <span className="mr-2">
                      {" "}
                      • {module.quizzes.length} اختبار
                    </span>
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2 space-x-reverse">
              {module.isExpanded ? (
                <ChevronUp className="w-3 h-3 sm:w-4 sm:h-4 text-[#6b7280] dark:text-zinc-400" />
              ) : (
                <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-[#6b7280] dark:text-zinc-400" />
              )}
            </div>
          </div>
        </button>
      </div>

      {/* Lessons and Quizzes List */}
      {module.isExpanded && (
        <div className="bg-white dark:bg-card">
          {module.lessons.map((lesson, lessonIndex) => (
            <div key={lesson.id}>
              <LessonItem
                lesson={lesson}
                currentLesson={currentLesson}
                onSelectLesson={onSelectLesson}
              />

              {/* Add quiz after lesson if it exists */}
            </div>
          ))}

          {/* Add quizzes at the end of module if they don't have specific lesson order */}
        </div>
      )}
    </div>
  );
}
