"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Module, Lesson } from "@/types/course";

interface VideoNavigationProps {
  modules: Module[];
  currentLesson: Lesson | null;
  onNextLesson: () => void;
  onPreviousLesson: () => void;
}

export default function VideoNavigation({
  modules,
  currentLesson,
  onNextLesson,
  onPreviousLesson,
}: VideoNavigationProps) {
  const allLessons = modules.flatMap((m) => m.lessons);
  const currentIndex = allLessons.findIndex(
    (lesson) => lesson.id === currentLesson?.id
  );
  const hasNext = currentIndex < allLessons.length - 1;
  const hasPrevious = currentIndex > 0;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between  mt-4 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 gap-4">
      <Button
        onClick={onNextLesson}
        disabled={!hasNext}
        className="text-white disabled:opacity-50 disabled:cursor-not-allowed text-sm"
        style={{ backgroundColor: '#873b6f' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#7a3563';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#873b6f';
        }}
      >
        الدرس التالي
        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1 rotate-180" />
      </Button>

      <div className="text-center order-first sm:order-none">
        <div className="text-xs sm:text-sm text-gray-600 text-right">
          الدرس {currentIndex + 1} من {allLessons.length}
        </div>
      </div>

      <Button
        onClick={onPreviousLesson}
        variant="outline"
        disabled={!hasPrevious}
        className="border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
      >
        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
        الدرس السابق
      </Button>
    </div>
  );
}
