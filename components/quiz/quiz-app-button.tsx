"use client";

import { useState } from "react";
import { GraduationCap, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { launchQuizApp } from "@/lib/launch-quiz-app";
import { quizAppUrl } from "@/lib/quiz-app";

/**
 * Sends the user to the quiz app with the current session (access + refresh).
 * TEMPORARY handoff for separate Vercel hosts — remove when COOKIE_DOMAIN is shared.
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
  const [pending, setPending] = useState(false);
  if (!href) return null;

  return (
    <Button
      type="button"
      variant="outline"
      disabled={pending}
      className={`flex items-center gap-2 ${className}`}
      style={{ borderColor: "#873b6f", color: "#873b6f" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "rgba(135, 59, 111, 0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "";
      }}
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
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <GraduationCap className="w-4 h-4" />
      )}
      {label}
    </Button>
  );
}
