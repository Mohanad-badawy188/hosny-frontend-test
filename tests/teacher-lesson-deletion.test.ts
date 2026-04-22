import test from "node:test";
import assert from "node:assert/strict";
import {
  LessonDeleteValidationError,
  validateOwnedVideoLessonDeletion,
} from "@/lib/teacher-lesson-deletion";
import { Module } from "@/types/course";

const createModule = (lessons: Module["lessons"]): Module => ({
  id: "module-1",
  title: "Module",
  description: "Module description",
  order: 1,
  courseId: "course-1",
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  lessons,
});

test("allows deleting video lessons owned by the teacher course", () => {
  const modules: Module[] = [
    createModule([
      {
        id: "lesson-video-1",
        title: "Video lesson",
        description: "Video",
        order: 1,
        duration: 12,
        type: "VIDEO",
        isPreview: false,
        moduleId: "module-1",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]),
  ];

  const lesson = validateOwnedVideoLessonDeletion(modules, "lesson-video-1");
  assert.equal(lesson.type, "VIDEO");
});

test("returns forbidden for non-video lesson deletion", () => {
  const modules: Module[] = [
    createModule([
      {
        id: "lesson-quiz-1",
        title: "Quiz lesson",
        description: "Quiz",
        order: 2,
        duration: 6,
        type: "QUIZ",
        isPreview: false,
        moduleId: "module-1",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]),
  ];

  assert.throws(
    () => validateOwnedVideoLessonDeletion(modules, "lesson-quiz-1"),
    (error: unknown) =>
      error instanceof LessonDeleteValidationError && error.code === "FORBIDDEN"
  );
});

test("returns not found when lesson does not belong to course modules", () => {
  const modules: Module[] = [
    createModule([
      {
        id: "lesson-video-2",
        title: "Another video lesson",
        description: "Video",
        order: 3,
        duration: 9,
        type: "VIDEO",
        isPreview: false,
        moduleId: "module-1",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]),
  ];

  assert.throws(
    () => validateOwnedVideoLessonDeletion(modules, "missing-lesson-id"),
    (error: unknown) =>
      error instanceof LessonDeleteValidationError && error.code === "NOT_FOUND"
  );
});
