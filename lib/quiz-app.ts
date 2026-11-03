/**
 * Deep links into the quiz app. It shares this app's login session, so these
 * are plain links — no token is ever put in the URL.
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
