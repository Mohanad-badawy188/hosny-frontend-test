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
                {moduleIndex + 1}
              </div>
              <div className="text-right">
                <h4 className="font-bold text-gray-800 text-xs sm:text-sm line-clamp-1">
                  {module.title}
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  {module.lessons.length} درس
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

      {/* Lessons List */}
      {module.isExpanded && (
        <div className="bg-white">
          {module.lessons.map((lesson) => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              currentLesson={currentLesson}
              onSelectLesson={onSelectLesson}
            />
          ))}
        </div>
      )}
    </div>
  );
}
