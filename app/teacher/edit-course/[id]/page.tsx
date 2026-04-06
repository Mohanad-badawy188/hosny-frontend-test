"use client";

import TeacherHeader from "@/components/teacher/TeacherHeader";
import EditCourseForm from "@/components/teacher/EditCourseForm";

interface EditCoursePageProps {
  params: {
    id: string;
  };
}

export default function EditCoursePage({ params }: EditCoursePageProps) {
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-none dark:bg-background dark:text-foreground"
      dir="rtl"
    >
      {/* Header */}
      <TeacherHeader onCreateCourse={() => {}} />

      {/* Main Content */}
      <EditCourseForm courseId={params.id} />
    </div>
  );
}
