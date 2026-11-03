"use client";

import { GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { isQuizAppEnabled, quizLessonUrl } from "@/lib/quiz-app";

/** Takes the student into the quiz app for this lesson. Session is shared. */
export function QuizLessonButton({ lessonId }: { lessonId: string }) {
  const href = quizLessonUrl(lessonId);
  if (!href || !isQuizAppEnabled()) return null;

  return (
    <Button asChild className="bg-[#873b6f] hover:bg-[#873b6f]/90">
      <a href={href}>
        <GraduationCap className="h-4 w-4" />
        اختبر نفسك على هذا الدرس
      </a>
    </Button>
  );
}
