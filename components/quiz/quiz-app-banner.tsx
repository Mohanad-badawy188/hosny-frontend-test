"use client";

import { useState } from "react";
import { ArrowLeft, GraduationCap, Loader2 } from "lucide-react";
import { launchQuizApp } from "@/lib/launch-quiz-app";
import { quizAppUrl } from "@/lib/quiz-app";

/**
 * Dashboard entry into the quiz app. Hands off access + refresh tokens so the
 * user lands signed in without pressing login again.
 * TEMPORARY handoff — remove when COOKIE_DOMAIN is shared.
 */
/** Lands on quiz home (`/`) so students see points/stats first. */
export function QuizAppBanner({ path = "/" }: { path?: string }) {
  const href = quizAppUrl(path);
  const [pending, setPending] = useState(false);
  if (!href) return null;

  return (
    <button
      type="button"
      disabled={pending}
      onClick={async () => {
        setPending(true);
        try {
          await launchQuizApp(href);
        } finally {
          setPending(false);
        }
      }}
      className="group mb-8 flex w-full items-center gap-4 rounded-2xl border border-[#873b6f]/20 bg-gradient-to-l from-[#873b6f]/10 to-transparent p-5 text-start transition-colors hover:border-[#873b6f]/40 dark:border-[#873b6f]/30"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#873b6f] text-white">
        {pending ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <GraduationCap className="h-6 w-6" />
        )}
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-bold text-gray-900 dark:text-white">
          نظام الاختبارات
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          اختبر نفسك في أي درس أو مقرر، وتابع نقاطك وترتيبك بين الطلاب.
        </p>
      </div>

      <ArrowLeft className="h-5 w-5 shrink-0 text-[#873b6f] transition-transform group-hover:-translate-x-1" />
    </button>
  );
}
