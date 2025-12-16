"use client";

import { Clock, Video, File, Target, FileText, Radio } from "lucide-react";
import { Lesson } from "@/types/course";
import { formatLessonDuration } from "@/components/helpers/formatHours";

interface VideoContentProps {
  currentLesson: Lesson | null;
}

export default function VideoContent({ currentLesson }: VideoContentProps) {
  if (!currentLesson) return null;
  console.log(currentLesson);
  return (
    <div className="flex-1 bg-white shadow-lg overflow-y-auto">
      <div className="p-3 sm:p-6">
        {/* Lesson Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 sm:mb-6 gap-4">
          <div className="flex-1 text-right">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-2">
              {currentLesson.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-4">
              {currentLesson.description}
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 sm:space-x-reverse gap-2">
              <div className="flex items-center space-x-2 space-x-reverse text-xs sm:text-sm text-gray-600">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                <span>{formatLessonDuration(currentLesson.duration)}</span>
              </div>
              <div className="flex items-center space-x-2 space-x-reverse text-xs sm:text-sm text-gray-600">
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
                {currentLesson.type === "LIVE_SESSION" && (
                  <Radio className="w-3 h-3 sm:w-4 sm:h-4" />
                )}
                <span>
                  {currentLesson.type === "ATTACHMENT" && "ملف مرفق"}
                  {currentLesson.type === "QUIZ" && "اختبار تفاعلي"}
                  {currentLesson.type === "DOCUMENT" && "مستند"}
                  {currentLesson.type === "LIVE_SESSION" && "جلسة مباشرة"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
