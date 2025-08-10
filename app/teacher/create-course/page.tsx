"use client";

import TeacherHeader from "@/components/teacher/TeacherHeader";
import CreateCourseForm from "@/components/teacher/CreateCourseForm";

export default function CreateCoursePage() {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader onCreateCourse={() => {}} />

      {/* Main Content */}
      <CreateCourseForm />
    </div>
  );
}
