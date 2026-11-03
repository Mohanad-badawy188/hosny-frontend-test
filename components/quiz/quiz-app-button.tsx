"use client";

import { GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { quizAppUrl } from "@/lib/quiz-app";

/**
 * Sends the user to the quiz app. Both apps share the session cookie, so the
 * user lands signed in. Renders nothing when NEXT_PUBLIC_QUIZ_APP_URL is unset.
 */
export function QuizAppButton({
  path = "/",
  label = "نظام الاختبارات",
  className = "",
}: {
  path?: string;
  label?: string;
  className?: string;
}) {
  const href = quizAppUrl(path);
  if (!href) return null;

  return (
    <Button
      asChild
      variant="outline"
      className={`flex items-center gap-2 ${className}`}
      style={{ borderColor: "#873b6f", color: "#873b6f" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(135, 59, 111, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "";
      }}
    >
      <a href={href}>
        <GraduationCap className="w-4 h-4" />
        {label}
      </a>
    </Button>
  );
}
