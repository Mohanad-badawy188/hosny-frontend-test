"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { Module, Lesson } from "@/types/course";
import LessonItem from "./LessonItem";

interface ModuleCardProps {
  module: Module;
  moduleIndex: number;
  currentLesson: Lesson | null;
  onToggleModule: (moduleId: string) => void;
  onSelectLesson: (lesson: Lesson) => void;
}

export default function ModuleCard({
  module,
  moduleIndex,
  currentLesson,
  onToggleModule,
  onSelectLesson,
}: ModuleCardProps) {
  // Check if this module contains the current lesson
  const isSelectedModule = currentLesson 
    ? module.lessons.some((lesson) => lesson.id === currentLesson.id)
    : false;

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden dark:border-zinc-700">
      {/* Module Header */}
      <div
        className={
          isSelectedModule
            ? "border-b border-gray-200 bg-[#e5e7eb] dark:border-zinc-700 dark:bg-zinc-800"
            : "border-b border-gray-200 bg-white dark:border-zinc-700 dark:bg-zinc-900"
        }
      >
        <button
          onClick={() => onToggleModule(module.id)}
          className={
            isSelectedModule
              ? "w-full py-2 px-3 sm:py-2.5 sm:px-3 text-right transition-colors bg-[#e5e7eb] hover:bg-[#d1d5db] dark:bg-zinc-800 dark:hover:bg-zinc-700"
              : "w-full py-2 px-3 sm:py-2.5 sm:px-3 text-right transition-colors bg-white hover:bg-[#f5f5f5] dark:bg-zinc-900 dark:hover:bg-zinc-800"
          }
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-3 space-x-reverse">
              <div
                className={
                  isSelectedModule
                    ? "w-6 h-6 me-3 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-xs sm:text-sm font-bold text-gray-900 shadow-sm bg-[#f3f4f6] dark:text-zinc-100 dark:bg-zinc-600"
                    : "w-6 h-6 me-3 sm:w-7 sm:h-7 rounded-md flex items-center justify-center text-xs sm:text-sm font-bold text-gray-900 shadow-sm bg-[#f0f0f0] dark:text-zinc-100 dark:bg-zinc-700"
                }
                style={{ display: "flex", alignItems: "center", justifyContent: "center", lineHeight: "1" }}
              >
                <span style={{ display: "block", textAlign: "center" }}>{module.order}</span>
              </div>
              <div className="text-right">
                <h4 className="font-bold text-gray-800 text-xs sm:text-sm line-clamp-1 dark:text-zinc-100">
                  {module.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1 dark:text-zinc-300">
                  {module.lessons.length} درس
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

      {/* Lessons List */}
      {module.isExpanded && (
        <div className="bg-white dark:bg-zinc-900">
          {module.lessons.map((lesson, lessonIndex) => (
            <div key={lesson.id}>
              <LessonItem
                lesson={lesson}
                currentLesson={currentLesson}
                onSelectLesson={onSelectLesson}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
