"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { Module, Lesson } from "@/types/course";
import LessonItem from "./LessonItem";
import QuizCard from "./QuizCard";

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
  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      {/* Module Header */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-purple-100">
        <button
          onClick={() => onToggleModule(module.id)}
          className="w-full p-3 sm:p-4 text-right hover:bg-purple-100/50 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
              <div className="w-6 h-6 me-3 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs sm:text-sm font-bold text-white shadow-sm">
                {module.order}
              </div>
              <div className="text-right">
                <h4 className="font-bold text-gray-800 text-xs sm:text-sm line-clamp-1">
                  {module.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  {module.lessons.length} درس
                  {module.quizzes && module.quizzes.length > 0 && (
                    <span className="mr-2"> • {module.quizzes.length} اختبار</span>
                  )}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2 space-x-reverse">
              {module.isExpanded ? (
                <ChevronUp className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" />
              ) : (
                <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600" />
              )}
            </div>
          </div>
        </button>
      </div>

      {/* Lessons and Quizzes List */}
      {module.isExpanded && (
        <div className="bg-white">
          {module.lessons.map((lesson, lessonIndex) => (
            <div key={lesson.id}>
              <LessonItem
                lesson={lesson}
                currentLesson={currentLesson}
                onSelectLesson={onSelectLesson}
              />
              
              {/* Add quiz after lesson if it exists */}
              {module.quizzes && 
               module.quizzes.find(quiz => 
                 quiz.order === lessonIndex + 1 || 
                 quiz.order === lesson.order + 0.5
               ) && (
                <div className="border-l-4 border-l-[#c44c6b]/30 bg-[#c44c6b]/5">
                  {module.quizzes
                    .filter(quiz => 
                      quiz.order === lessonIndex + 1 || 
                      quiz.order === lesson.order + 0.5
                    )
                    .map(quiz => (
                      <QuizCard
                        key={quiz.id}
                        quiz={quiz}
                        onStartQuiz={onStartQuiz}
                        isCurrentQuiz={currentQuiz?.id === quiz.id}
                      />
                    ))}
                </div>
              )}
            </div>
          ))}
          
          {/* Add quizzes at the end of module if they don't have specific lesson order */}
          {module.quizzes && 
           module.quizzes.filter(quiz => 
             !quiz.order || 
             quiz.order > module.lessons.length
           ).length > 0 && (
            <div className="border-l-4 border-l-[#c44c6b]/30 bg-[#c44c6b]/5">
              {module.quizzes
                .filter(quiz => 
                  !quiz.order || 
                  quiz.order > module.lessons.length
                )
                .map(quiz => (
                  <QuizCard
                    key={quiz.id}
                    quiz={quiz}
                    onStartQuiz={onStartQuiz}
                    isCurrentQuiz={currentQuiz?.id === quiz.id}
                  />
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
