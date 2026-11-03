"use client";

import { ArrowLeft, GraduationCap } from "lucide-react";
import { quizAppUrl } from "@/lib/quiz-app";

/**
 * Dashboard entry point into the quiz app. The session cookie is shared, so
 * the user is already signed in when they land there.
 */
/** Lands on quiz home (`/`) so students see points/stats first. */
export function QuizAppBanner({ path = "/" }: { path?: string }) {
  const href = quizAppUrl(path);
  if (!href) return null;

  return (
    <a
      href={href}
      className="group mb-8 flex items-center gap-4 rounded-2xl border border-[#873b6f]/20 bg-gradient-to-l from-[#873b6f]/10 to-transparent p-5 transition-colors hover:border-[#873b6f]/40 dark:border-[#873b6f]/30"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#873b6f] text-white">
        <GraduationCap className="h-6 w-6" />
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
    </a>
  );
}
