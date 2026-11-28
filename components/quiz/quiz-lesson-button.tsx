"use client";

import { useState } from "react";
import { GraduationCap, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { launchQuizApp } from "@/lib/launch-quiz-app";
import { isQuizAppEnabled, quizLessonUrl } from "@/lib/quiz-app";

/** Takes the student into the quiz app for this lesson with a live session. */
export function QuizLessonButton({ lessonId }: { lessonId: string }) {
  const href = quizLessonUrl(lessonId);
  const [pending, setPending] = useState(false);
  if (!href || !isQuizAppEnabled()) return null;

  return (
    <Button
      type="button"
      disabled={pending}
      className="bg-[#873b6f] hover:bg-[#873b6f]/90"
      onClick={async () => {
        setPending(true);
        try {
          await launchQuizApp(href);
        } finally {
          setPending(false);
        }
      }}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <GraduationCap className="h-4 w-4" />
      )}
      اختبر نفسك على هذا الدرس
    </Button>
  );
}
