import { Lesson, Module } from "@/types/course";

type LessonDeleteValidationCode = "NOT_FOUND" | "FORBIDDEN";

export class LessonDeleteValidationError extends Error {
  code: LessonDeleteValidationCode;

  constructor(code: LessonDeleteValidationCode, message: string) {
    super(message);
    this.code = code;
  }
}

export function findLessonInCourseModules(
  modules: Module[],
  lessonId: string
): Lesson | null {
  for (const module of modules) {
    const lesson = module.lessons?.find((candidate) => candidate.id === lessonId);
    if (lesson) {
      return lesson;
    }
  }

  return null;
}

export function validateOwnedVideoLessonDeletion(
  modules: Module[],
  lessonId: string
): Lesson {
  const lesson = findLessonInCourseModules(modules, lessonId);

  if (!lesson) {
    throw new LessonDeleteValidationError(
      "NOT_FOUND",
      "Lesson was not found in this course"
    );
  }

  if (lesson.type !== "VIDEO") {
    throw new LessonDeleteValidationError(
      "FORBIDDEN",
      "Only video lessons can be deleted with this action"
    );
  }

  return lesson;
}
