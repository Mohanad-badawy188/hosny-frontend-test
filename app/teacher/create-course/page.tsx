"use client";

import TeacherHeader from "@/components/teacher/TeacherHeader";
import CreateCourseForm from "@/components/teacher/CreateCourseForm";

export default function CreateCoursePage() {
  return (
    <div
      className="min-h-screen bg-white"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader onCreateCourse={() => {}} />

      {/* Main Content */}
      <CreateCourseForm />
    </div>
  );
}
