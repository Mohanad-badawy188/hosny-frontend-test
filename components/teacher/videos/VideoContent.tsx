"use client";

import { Clock, Video, File, Target, FileText, Radio, Type } from "lucide-react";
import { Lesson, Module } from "@/types/course";
import { formatLessonDuration } from "@/components/helpers/formatHours";

interface VideoContentProps {
  currentLesson: Lesson | null;
  modules?: Module[];
}

export default function VideoContent({ currentLesson, modules = [] }: VideoContentProps) {
  if (!currentLesson) return null;
  console.log(currentLesson);
  
  // Calculate lesson number
  const allLessons = modules.flatMap((m) => m.lessons);
  const currentIndex = allLessons.findIndex(
    (lesson) => lesson.id === currentLesson?.id
  );
  const lessonNumber = currentIndex + 1;
  const totalLessons = allLessons.length;
  
  return (
    <div className="flex-1">
      <div className="bg-white shadow-lg rounded-2xl mx-2 sm:mx-4 lg:mx-6 dark:border dark:border-border dark:bg-card">
        <div className="px-2 sm:px-3 pt-2 sm:pt-2 pb-1 sm:pb-1.5">
          {/* Lesson Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2 sm:mb-3 gap-2.5">
            <div className="flex-1 text-right">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-1 dark:text-zinc-100">
                {currentLesson.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 mb-1.5 dark:text-zinc-400">
                {currentLesson.description}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 sm:space-x-reverse gap-1">
                <div className="flex items-center space-x-1 space-x-reverse text-xs sm:text-sm text-gray-600 dark:text-zinc-400">
                  <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{formatLessonDuration(currentLesson.duration)}</span>
                </div>
                <div className="flex items-center space-x-1 space-x-reverse text-xs sm:text-sm text-gray-600 dark:text-zinc-400">
                  {currentLesson.type === "VIDEO" && (
                    <Video className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  {currentLesson.type === "ATTACHMENT" && (
                    <File className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  {currentLesson.type === "QUIZ" && (
                    <Target className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  {currentLesson.type === "DOCUMENT" && (
                    <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  {currentLesson.type === "TEXT" && (
                    <Type className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  {currentLesson.type === "LIVE_SESSION" && (
                    <Radio className="w-3 h-3 sm:w-4 sm:h-4" />
                  )}
                  <span>
                    {currentLesson.type === "ATTACHMENT" && "ملف مرفق"}
                    {currentLesson.type === "QUIZ" && "اختبار تفاعلي"}
                    {currentLesson.type === "DOCUMENT" && "مستند"}
                    {currentLesson.type === "TEXT" && "نص فقط"}
                    {currentLesson.type === "LIVE_SESSION" && "جلسة مباشرة"}
                  </span>
                  {totalLessons > 0 && (
                    <span className="text-xs sm:text-sm text-gray-600 mr-2 dark:text-zinc-400">
                      • الدرس {lessonNumber} من {totalLessons}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
