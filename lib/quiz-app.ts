/**
 * Deep-link helpers for the quiz app.
 * On separate hosts (e.g. two Vercel apps), use launchQuizApp() / the quiz
 * button components so access + refresh tokens are handed off via /auth/bridge.
 * TEMPORARY — plain shared-cookie links are enough once COOKIE_DOMAIN is set.
 */

export const QUIZ_APP_URL = (process.env.NEXT_PUBLIC_QUIZ_APP_URL ?? "").replace(
  /\/+$/,
  "",
);

export const isQuizAppEnabled = () => QUIZ_APP_URL.length > 0;

export function quizAppUrl(path = "/") {
  if (!isQuizAppEnabled()) return null;
  return `${QUIZ_APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** "Take a quiz on this lesson" from a lesson page. */
export function quizLessonUrl(lessonId: string) {
  return quizAppUrl(`/student/start?scope=LESSON&lessonId=${encodeURIComponent(lessonId)}`);
}

/** Teacher question bank for a lesson. */
export function quizLessonBankUrl(lessonId: string) {
  return quizAppUrl(`/teacher/lessons/${encodeURIComponent(lessonId)}`);
}
